package group4.quizzion.service;

import group4.quizzion.error.UserNotFoundException;
import group4.quizzion.model.QuestionSet;
import group4.quizzion.model.User;
import group4.quizzion.repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;

@Service
public class UserService {

    private final UserRepo userRepo;

    @Autowired
    public UserService(UserRepo userRepo) {
        this.userRepo = userRepo;
    }

    public List<User> findAllUsers() {
        return userRepo.findAll();
    }

    public User updateUser(User user) {
        return userRepo.save(user);
    }

    public User getUserById(Long id) {
        return userRepo.findById(id).orElseThrow(() -> new UserNotFoundException("User by id " + id + " not found"));
    }

    public void deleteUserById(Long id) {
        userRepo.deleteUserById(id);
    }

    public Set<QuestionSet> getCreatedQuestionSetsById(Long id) {
        User user = getUserById(id);
        return user.getCreatedQuestionSet();
    }

    public Set<QuestionSet> getSavedQuestionSetsById(Long id) {
        User user = getUserById(id);
        return user.getSavedQuestionSet();
    }
}
