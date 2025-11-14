package group4.quizzion.error;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import java.time.LocalDateTime;

@ControllerAdvice
public class CustomExceptionHandler {

    private ResponseEntity<ApiError> createErrorResponse(Exception e, HttpStatus status) {
        ApiError apiError = new ApiError(e.getMessage(), status, LocalDateTime.now());
        return new ResponseEntity<>(apiError, status);
    }

    @ExceptionHandler({UserNotFoundException.class, QuestionSetNotFound.class,
            QuestionNotFoundException.class, TagNotFoundException.class})
    public ResponseEntity<ApiError> handleNotFoundException(Exception e) {
        return createErrorResponse(e, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<ApiError> handleAuthenticationException(Exception e) {
        return createErrorResponse(e, HttpStatus.UNAUTHORIZED);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiError> handleGenericException(Exception e) {
        return createErrorResponse(e, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
