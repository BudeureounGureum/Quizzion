package group4.quizzion.error;

public class QuestionSetNotFound extends RuntimeException {
    public QuestionSetNotFound(String message) {
        super(message);
    }
}