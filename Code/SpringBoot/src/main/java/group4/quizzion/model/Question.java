package group4.quizzion.model;

import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Question extends BaseEntity {

    private QuestionType questionType;
    private String statement;
    private String answer;

    @ManyToOne
    @JoinColumn(name = "set_id")
    private QuestionSet questionSet;

    public Question() {}

    public Question(QuestionType questionType, String statement, String answer, QuestionSet questionSet) {
        this.questionType = questionType;
        this.statement = statement;
        this.answer = answer;
        this.questionSet = questionSet;
    }

    public QuestionType getQuestionType() {
        return questionType;
    }

    public void setQuestionType(QuestionType questionType) {
        this.questionType = questionType;
    }

    public String getStatement() {
        return statement;
    }

    public void setStatement(String statement) {
        this.statement = statement;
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
