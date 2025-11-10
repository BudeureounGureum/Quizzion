package group4.quizzion.model;

import jakarta.persistence.*;

import java.util.HashSet;
import java.util.Set;

@Entity
public class QuestionSet extends BaseEntity {

    private String title;
    private String lesson;
    private Boolean public_;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User creator;

    @ManyToMany(mappedBy = "savedQuestionSet")
    private Set<User> usersSave = new HashSet<>();

    @ManyToMany
    @JoinTable(
            name = "set_tag",
            joinColumns = @JoinColumn(name = "set_id"),
            inverseJoinColumns = @JoinColumn(name = "tag_id")
    )
    private Set<Tag> tags = new HashSet<>();

    @OneToMany(mappedBy = "questionSet")
    private Set<Question> questions = new HashSet<>();

    public QuestionSet() {}

    public QuestionSet(String title, String lesson, Boolean public_, User creator) {
        this.title = title;
        this.lesson = lesson;
        this.public_ = public_;
        this.creator = creator;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getLesson() {
        return lesson;
    }

    public void setLesson(String lesson) {
        this.lesson = lesson;
    }

    public Boolean isPublic() {
        return public_;
    }

    public void setPublic(boolean public_) {
        this.public_ = public_;
    }

    public User getCreator() {
        return creator;
    }

    public void setCreator(User creator) {
        this.creator = creator;
    }

    public Set<User> getUsersSave() {
        return usersSave;
    }

    public void addUserSave(User user) {
        usersSave.add(user);
    }

    public void removeUserSave(User user) {
        usersSave.remove(user);
    }

    public Set<Tag> getTags() {
        return tags;
    }

    public void addTag(Tag tag) {
        tags.add(tag);
    }

    public void removeTag(Tag tag) {
        tags.remove(tag);
    }

    public Set<Question> getQuestions() {
        return questions;
    }

    public void addQuestion(Question question) {
        questions.add(question);
    }

    public void removeQuestion(Question question) {
        questions.remove(question);
    }
}
