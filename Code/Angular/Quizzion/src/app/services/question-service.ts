import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IQuestion } from '../interfaces/question-interface';
import { Question } from '../models/question';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class QuestionService {
  private readonly backEndURL = 'http://localhost:8090';
  private readonly http = inject(HttpClient);
  
  postQuestion(questionData: IQuestion): Observable<Question | null> {
    console.log('Posting question with data:', questionData);
    return this.http.post<IQuestion>(this.backEndURL + '/api/question/add', questionData).pipe(
      map((data: IQuestion) => Question.fromJson(data))
    );
  }

  updateQuestion(questionData: IQuestion): Observable<Question | null> {
    return this.http.put<IQuestion>(this.backEndURL + '/api/question/update', questionData).pipe(
      map((data: IQuestion) => Question.fromJson(data))
    );
  }

  deleteQuestion(questionID: number) {
    return this.http.delete(this.backEndURL + '/api/question/' + questionID +'/delete');
  }
}
