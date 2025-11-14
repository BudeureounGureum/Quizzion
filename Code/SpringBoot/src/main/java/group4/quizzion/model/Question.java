package group4.quizzion.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Question extends BaseEntity {

    private QuestionType questionType;
    private String wording;
    private String answer;

    @JsonIgnore
    @ManyToOne
    @JoinColumn(name = "set_id")
    private QuestionSet questionSet;

    public Question() {}

    public Question(QuestionType questionType, String wording, String answer, QuestionSet questionSet) {
        this.questionType = questionType;
        this.wording = wording;
        this.answer = answer;
        this.questionSet = questionSet;
    }

    public QuestionType getQuestionType() {
        return questionType;
    }

    public void setQuestionType(QuestionType questionType) {
        this.questionType = questionType;
    }

    public String getWording() {
        return wording;
    }

    public void setWording(String statement) {
        this.wording = statement;
    }

    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String answer) {
        this.answer = answer;
    }

    public QuestionSet getQuestionSet() {
        return questionSet;
    }

    public void setQuestionSet(QuestionSet questionSet) {
        this.questionSet = questionSet;
    }
}
