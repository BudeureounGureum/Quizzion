import { Component, inject, signal, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators, FormArray } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTabsModule } from '@angular/material/tabs';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { firstValueFrom, Subscription } from 'rxjs';
import { NavigationBanner } from '../../components/navigation-banner/navigation-banner';
import { IQuestion } from '../../interfaces/question-interface';
import { TagService } from '../../services/tag-service';
import { SetService } from '../../services/set-service';
import { ImageService } from '../../services/image-service';
import { ISet } from '../../interfaces/set-interface';
import { Set } from '../../models/set';
import { Tag } from '../../models/tag';
import { QuestionService } from '../../services/question-service';
import { Question } from '../../models/question';
import { UserService } from '../../services/user-service';

/*
  - imagePreview: Base64 preview for image questions (for display only)
  - isRemoving: Triggers CSS removal animation before deletion
  */
interface QuestionDisplay {
  readonly id?: number;
  readonly questionType: number;
  readonly wording: string;
  readonly answer: string;
  imagePreview?: string;
  isRemoving?: boolean;
}

@Component({
  selector: 'app-set-modification-page',
  imports: [
    NavigationBanner,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSlideToggleModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatDialogModule,
    MatTabsModule
  ],
  templateUrl: './set-modification-page.html',
  styleUrl: './set-modification-page.css',
  host: {'(document:keydown.Escape)': 'closeQuestionDialog()'}
})
export class SetModificationPage implements OnInit {
  private formBuilder = inject(FormBuilder);
  private tagService = inject(TagService);
  private setService = inject(SetService);
  private questionService = inject(QuestionService);
  private userService = inject(UserService);
  private imageService = inject(ImageService);
  private router = inject(Router);
  private location = inject(Location);
  creationMode : boolean = true;
  private readonly subs: Subscription[] = [];

  formGroup = this.formBuilder.group({
    title: ['', [Validators.required]],
    public: [true],
    tags: this.formBuilder.array<string>([]),
  });

  availableTags: Tag[] = [];
  questions = signal<QuestionDisplay[]>([]);
  pdfPath = signal<string>('');
  
  // Store original data for cancel functionality in modification mode
  private originalSetData: Set | null = null;
  private originalQuestionsMap = new Map<number, QuestionDisplay>();
  
  // Track new questions (without backend IDs yet), modified questions, and deleted question IDs
  private newQuestionsIndices = signal<number[]>([]);
  private modifiedQuestionIds = signal<number[]>([]);
  private deletedQuestionIds = signal<number[]>([]);
  private newQuestionIdCounter = -1;
  
  isDialogOpen = signal<boolean>(false);
  isConfirmDeleteOpen = signal<boolean>(false);
  editingQuestionIndex = signal<number | null>(null);
  selectedImagePreview = signal<string | null>(null);
  
  questionDialogForm = this.formBuilder.group({
    questionType: [0],
    wording: [''],
    answer: ['', [Validators.required]],
    imagePath: ['']
  });

  // Computed property for form validation based on question type
  get isQuestionFormValid(): boolean {
    const questionType = this.questionDialogForm.get('questionType')?.value ?? 0;
    const answer = this.questionDialogForm.get('answer')?.value;
    
    if (!answer || answer.trim() === '') {
      return false;
    }
    
    if (questionType === 0) {
      const wording = this.questionDialogForm.get('wording')?.value;
      return !!(wording && wording.trim() !== '');
    } else if (questionType === 1) {
      const imagePath = this.questionDialogForm.get('imagePath')?.value;
      return !!(imagePath && imagePath.trim() !== '');
    }
    
    return false;
  }

  get tags() {
    return this.formGroup.get('tags') as FormArray;
  }

  private questionTypeToString(type: number): string {
    return type === 0 ? 'TEXT' : 'IMAGE';
  }

  ngOnInit() {
    this.subs.push(this.tagService.getAvailableTags().subscribe({
      next: (tags: Tag[]) => {this.availableTags = tags;},
      error: (err) => {console.error('Erreur lors du chargement des tags disponibles:', err);}
    }));

    // Check if we're editing an existing set
    const currentSet = this.setService.currentSet();
    
    if (currentSet) {
      this.creationMode = false;
      
      // Store original data for cancel functionality
      this.originalSetData = currentSet;
      
      this.formGroup.patchValue({
        title: currentSet.title,
        public: currentSet.isPublic
      });
      
      if (currentSet.lessonPath) {
        this.pdfPath.set(currentSet.lessonPath);
      }
      
      const questionsWithDefaults: QuestionDisplay[] = currentSet.questions().map(q => ({
        id: q.id,
        questionType: q.questionType,
        wording: q.wording,
        answer: q.answer,
        imagePreview: q.questionType === 1 ? this.imageService.getImageUrl(q.wording) : undefined,
        isRemoving: false
      }));
      this.questions.set(questionsWithDefaults);
      
      // Store original questions for comparison
      questionsWithDefaults.forEach(q => {
        if (q.id) {
          this.originalQuestionsMap.set(q.id, { ...q });
        }
      });
      
      const currentTags = currentSet.tags();
      currentTags.forEach(tag => {
        this.tags.push(this.formBuilder.control(tag.name));
      });
    }
  }

  isTagSelected(tag: string): boolean {
    return this.tags.value.includes(tag);
  }

  toggleTag(tag: string) {
    const index = this.tags.value.indexOf(tag);
    
    if (index >= 0) {
      this.tags.removeAt(index);
    } else {
      this.tags.push(this.formBuilder.control(tag));
    }
  }

  addQuestion() {
    this.editingQuestionIndex.set(null);
    this.selectedImagePreview.set(null);
    this.questionDialogForm.reset({
      questionType: 0,
      wording: '',
      answer: '',
      imagePath: ''
    });
    setTimeout(() => {
      this.isDialogOpen.set(true);
    }, 0);
  }

  openQuestionDialog(index: number) {
    const question = this.questions()[index];
    this.editingQuestionIndex.set(index);
    
    if (question.questionType === 1) {
      this.selectedImagePreview.set(question.imagePreview || null);
    } else {
      this.selectedImagePreview.set(null);
    }
    
    this.questionDialogForm.patchValue({
      questionType: question.questionType,
      wording: question.wording,
      answer: question.answer,
      imagePath: question.questionType === 1 ? question.wording : ''
    });
    
    this.isDialogOpen.set(true);
  }

  closeQuestionDialog() {
    this.isDialogOpen.set(false);
    this.editingQuestionIndex.set(null);
    this.selectedImagePreview.set(null);
    this.questionDialogForm.reset({
      questionType: 0,
      wording: '',
      answer: '',
      imagePath: ''
    });
  }

  saveQuestion() {
    if (!this.isQuestionFormValid) return;

    const formValue = this.questionDialogForm.value;
    const questionType = formValue.questionType!;
    
    const editIndex = this.editingQuestionIndex();
    
    if (editIndex !== null) {
      this.questions.update(questions => {
        const updated = [...questions];
        const questionId = updated[editIndex].id;
        updated[editIndex] = {
          ...updated[editIndex],
          questionType: questionType,
          wording: questionType === 0 ? (formValue.wording || '') : (formValue.imagePath || ''),
          answer: formValue.answer || '',
          imagePreview: questionType === 1 ? (this.selectedImagePreview() || undefined) : undefined,
        };
        
        // Track as modified if it's an existing question (positive ID) and has changed
        if (questionId && questionId > 0) {
          const original = this.originalQuestionsMap.get(questionId);
          if (original && (
            original.questionType !== updated[editIndex].questionType ||
            original.wording !== updated[editIndex].wording ||
            original.answer !== updated[editIndex].answer
          )) {
            this.modifiedQuestionIds.update(ids => {
              if (!ids.includes(questionId)) {
                return [...ids, questionId];
              }
              return ids;
            });
          }
        }
        
        return updated;
      });
    } else {
      const tempId = this.newQuestionIdCounter--;
      console.log('Adding new question with temp ID:', tempId);
      const questionData: QuestionDisplay = {
        id: tempId,
        questionType: questionType,
        wording: questionType === 0 ? (formValue.wording || '') : (formValue.imagePath || ''),
        answer: formValue.answer || '',
        imagePreview: questionType === 1 ? (this.selectedImagePreview() || undefined) : undefined,
        isRemoving: false
      };
      
      this.questions.update(questions => {
        const newQuestions = [...questions, questionData];
        console.log('Questions array after adding:', newQuestions);
        console.log('Question IDs:', newQuestions.map(q => q.id));
        this.newQuestionsIndices.update(indices => [...indices, newQuestions.length - 1]);
        return newQuestions;
      });
    }

    this.closeQuestionDialog();
  }

  async onQuestionImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      
      // Use the image service to convert file to data URL for preview
      const dataUrl = await this.imageService.fileToDataUrl(file);
      this.selectedImagePreview.set(dataUrl);
      
      this.questionDialogForm.patchValue({ imagePath: file.name });
      
      console.warn(`Veuillez vous assurer que "${file.name}" se situe dans le dossier "public/" pour qu'il soit accessible.`);
    }
  }

  triggerQuestionImageUpload() {
    const fileInput = document.getElementById('questionImageInput') as HTMLInputElement;
    fileInput?.click();
  }

  removeQuestionImage() {
    this.questionDialogForm.patchValue({ imagePath: '' });
    this.selectedImagePreview.set(null);
    const fileInput = document.getElementById('questionImageInput') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  onQuestionTypeChange(tabIndex: number) {
    this.questionDialogForm.patchValue({ questionType: tabIndex });
  }

  removeQuestion(index: number) {
    const questionToRemove = this.questions()[index];
    
    // If it's an existing question (positive ID), track it for deletion
    if (questionToRemove.id && questionToRemove.id > 0) {
      this.deletedQuestionIds.update(ids => [...ids, questionToRemove.id!]);
    }
    
    // Remove from new questions indices if it's there
    this.newQuestionsIndices.update(indices => 
      indices.filter(i => i !== index).map(i => i > index ? i - 1 : i)
    );
    
    // Mark the question as "removing" to trigger the CSS animation
    this.questions.update(questions => {
      const updated = [...questions];
      updated[index] = { ...updated[index], isRemoving: true };
      return updated;
    });

    setTimeout(() => {
      this.questions.update(questions => questions.filter((_, i) => i !== index));
    }, 300);
  }

  onPdfSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.pdfPath.set(file.name);
      console.warn(`Veuillez vous assurer que "${file.name}" se situe dans le dossier "public/" pour qu'il soit accessible.`);
    }
  }

  triggerPdfUpload() {
    const fileInput = document.getElementById('pdfInput') as HTMLInputElement;
    fileInput?.click();
  }

  removePdf() {
    this.pdfPath.set('');
    
    const fileInput = document.getElementById('pdfInput') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  async handleSubmit() {
    if (!this.formGroup.valid) return;

    if (this.creationMode) {
      await this.handleCreation();
    } else {
      await this.handleModification();
    }
  }

  private async handleCreation() {
    try {
      const tagIds = this.getTagIdsFromNames(this.tags.value);
      
      const questionPromises = this.questions().map(q => {
        const questionData: IQuestion = {
          questionType: this.questionTypeToString(q.questionType),
          wording: q.wording,
          answer: q.answer
        };
        return firstValueFrom(this.questionService.postQuestion(questionData));
      });
      
      const createdQuestions: Question[] = await Promise.all(questionPromises) as Question[];
      const questionIds = createdQuestions.map(q => q.id);
    
      const setData: ISet = {
        title: this.formGroup.get('title')?.value || '',
        isPublic: this.formGroup.get('public')?.value || false,
        lessonPath: this.pdfPath(),
        idCreator: this.userService.loggedInUser()?.id || 0,
      };

      let newSet: Set | null = await firstValueFrom(this.setService.postSet(setData));
      
      if (!newSet) {
        throw new Error('Failed to create set');
      }
      
      // Set the newly created set as current BEFORE adding tags and questions
      this.setService.setCurrentSet(newSet);
      
      const tagAdditionPromises = tagIds.map(
        (t: number) => firstValueFrom(this.setService.addTag(t))
      );

      const questionAdditionPromises = questionIds.map(
        (q: number) => firstValueFrom(this.setService.addQuestion(q))
      );
      await Promise.all([...tagAdditionPromises, ...questionAdditionPromises]);
      
      // Now load the questions and tags after they've been added
      await firstValueFrom(newSet.loadQuestions(this.setService));
      await firstValueFrom(newSet.loadTags(this.setService));
      
      // Refresh the user's created sets cache before navigating
      await firstValueFrom(this.userService.refreshCreatedSets());
      
      this.router.navigate(['/home-page']);
      
    } catch (error) {
      console.error('Erreur lors de création du set:', error);
    }
  }

  private async handleModification() {
    const currentSet = this.setService.currentSet();
    if (!currentSet?.id) return;

    try {
      const removeQuestionsPromises = this.deletedQuestionIds().map(
        (questionId: number) => firstValueFrom(this.setService.removeQuestion(questionId))
      );
      await Promise.all(removeQuestionsPromises);

      const deletePromises = this.deletedQuestionIds().map(
        questionId => firstValueFrom(this.questionService.deleteQuestion(questionId))
      );
      await Promise.all(deletePromises);

      console.log('All questions before filtering:', this.questions());
      console.log('All question IDs:', this.questions().map(q => q.id));
      const newQuestions = this.questions().filter(q => q.id && q.id < 0);
      console.log('New questions to create (filtered by id < 0):', newQuestions.length, newQuestions);
      const createPromises = newQuestions.map(question => {
        const questionData: IQuestion = {
          questionType: this.questionTypeToString(question.questionType),
          wording: question.wording,
          answer: question.answer
        };
        console.log('Creating question:', questionData);
        return firstValueFrom(this.questionService.postQuestion(questionData));
      });
      const createdQuestions = await Promise.all(createPromises) as Question[];
      console.log('Created questions:', createdQuestions);
      
      const questionAdditionPromises = createdQuestions.map(q => q.id).map(id => {
        console.log('Adding question to set:', id);
        return firstValueFrom(this.setService.addQuestion(id));
      }
      );
      await Promise.all(questionAdditionPromises);
      console.log('All new questions added to set');

      // Update modified questions
      const modifiedQuestions = this.questions().filter(q => 
        q.id && q.id > 0 && this.modifiedQuestionIds().includes(q.id)
      );
      const updatePromises = modifiedQuestions.map(question => {
        const questionData: IQuestion = {
          id: question.id!,
          questionType: this.questionTypeToString(question.questionType),
          wording: question.wording,
          answer: question.answer
        };
        return firstValueFrom(this.questionService.updateQuestion(questionData));
      });
      await Promise.all(updatePromises);

      const currentTagNames = this.tags.value;
      const originalTagNames = this.originalSetData!.tags().map(tag => tag.name);
      
      const tagsToRemove = originalTagNames.filter((name: string) => !currentTagNames.includes(name));
      const removeTagIds = this.getTagIdsFromNames(tagsToRemove);
      
      const tagsToAdd = currentTagNames.filter((name: string) => !originalTagNames.includes(name));
      const addTagIds = this.getTagIdsFromNames(tagsToAdd);
      
      const removeTagPromises = removeTagIds.map(tagId =>
        firstValueFrom(this.setService.removeTag(tagId)));
      await Promise.all(removeTagPromises);
      
      const addTagPromises = addTagIds.map(tagId =>
        firstValueFrom(this.setService.addTag(tagId)));
      await Promise.all(addTagPromises);

      const setUpdateData: ISet = {
        id: currentSet.id,
        title: this.formGroup.get('title')?.value || '',
        isPublic: this.formGroup.get('public')?.value || false,
        lessonPath: this.pdfPath(),
        idCreator: currentSet.idCreator
      };

      // Update the set metadata
      console.log('Updating set with data:', setUpdateData);
      await firstValueFrom(this.setService.updateSet(setUpdateData));
      
      // Get the updated set from the service (which was updated by updateSet)
      const updatedSet = this.setService.currentSet();
      console.log('Current set after update:', updatedSet);
      
      if (updatedSet) {
        // Force reload questions and tags from backend to ensure we have latest data
        console.log('Force loading questions and tags from backend...');
        await firstValueFrom(updatedSet.loadQuestions(this.setService));
        await firstValueFrom(updatedSet.loadTags(this.setService));
        console.log('Questions loaded:', updatedSet.questions().length);
        console.log('Tags loaded:', updatedSet.tags().length);
        
        // Update sessionStorage with the complete set
        this.setService.setCurrentSet(updatedSet);
      }
      
      // Refresh the user's created sets cache AND popular sets cache
      await firstValueFrom(this.userService.refreshCreatedSets());
      await firstValueFrom(this.setService.getPopularSets(true));
      
      this.router.navigate(['/set-page']);
      
    } catch (error) {
      console.error('Erreur durant la modification du set:', error);
    }
  }

  private getTagIdsFromNames(tagNames: string[]): number[] {
    const tagIds: number[] = [];
    
    tagNames.forEach(name => {
      const tag = this.availableTags.find(t => t.name === name);
      if (tag) {tagIds.push(tag.id);}
    });
    return tagIds;
  }

  handleCancel() {
    if (this.creationMode) {
      this.navigateBack();
    } else {
      if (this.originalSetData) {
        this.formGroup.patchValue({
          title: this.originalSetData.title,
          public: this.originalSetData.isPublic
        });
        this.pdfPath.set(this.originalSetData.lessonPath);
        
        const questionsWithDefaults: QuestionDisplay[] = this.originalSetData.questions().map(q => ({
          id: q.id,
          questionType: q.questionType,
          wording: q.wording,
          answer: q.answer,
          imagePreview: q.questionType === 1 ? this.imageService.getImageUrl(q.wording) : undefined,
          isRemoving: false
        }));
        this.questions.set(questionsWithDefaults);
        
        this.tags.clear();
        this.originalSetData.tags().forEach(tag => {
          this.tags.push(this.formBuilder.control(tag.name));
        });
      }
      this.navigateBack();
    }
  }

  openDeleteConfirmation() {
    this.isConfirmDeleteOpen.set(true);
  }

  closeDeleteConfirmation() {
    this.isConfirmDeleteOpen.set(false);
  }

  async confirmDelete() {
    if (!this.originalSetData?.id) return;
    
    try {
      const questionIds = this.originalSetData.questions()
        .map(q => q.id)
        .filter(id => id !== undefined) as number[];
      const tagIds = this.originalSetData.tags().map(t => t.id);
      
      const questionRemovePromises = questionIds.map(questionId =>
        firstValueFrom(this.setService.removeQuestion(questionId)));
      await Promise.all(questionRemovePromises);
      const deleteQuestionPromises = questionIds.map(questionId =>
        firstValueFrom(this.questionService.deleteQuestion(questionId)));
      await Promise.all(deleteQuestionPromises);
      const tagRemovePromises = tagIds.map(tagId =>
        firstValueFrom(this.setService.removeTag(tagId)));
      await Promise.all(tagRemovePromises);
      
      await firstValueFrom(this.setService.deleteSet(this.originalSetData.id));
      
      this.setService.setCurrentSet(null);
      this.formGroup.reset();
      this.closeDeleteConfirmation();

      this.subs.push(this.userService.refreshCreatedSets().subscribe());
      this.router.navigate(['/home-page']);
      
    } catch (error) {
      console.error('Erreur lors de la suppression du set:', error);
    }
  }

  // Navigate back to the previous page
  private navigateBack() {
    if (this.creationMode) {
      this.router.navigate(['home-page']);
    } else {
      this.location.back();
    }
  }
}
