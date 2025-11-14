package group4.quizzion.service;

import group4.quizzion.dto.QuestionSetDTO;
import group4.quizzion.dto.UserDTO;
import group4.quizzion.error.UserNotFoundException;
import group4.quizzion.model.QuestionSet;
import group4.quizzion.model.User;
import group4.quizzion.repo.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepo userRepo;
    private final QuestionSetService questionSetService;

    @Autowired
    public UserService(UserRepo userRepo, QuestionSetService questionSetService) {
        this.userRepo = userRepo;
        this.questionSetService = questionSetService;
    }

    public List<UserDTO> findAllUsers() {
        return userRepo.findAll().stream().map(UserDTO::new).toList();
    }

    public UserDTO saveUser(User user) {
        return new UserDTO(userRepo.save(user));
    }

    public UserDTO updateUser(UserDTO newUserInfo) {
        User user = getFullUserById(newUserInfo.getId());
        if (newUserInfo.getUsername() != null) user.setUsername(newUserInfo.getUsername());
        if (newUserInfo.getEmail() != null) user.setEmail(newUserInfo.getEmail());
        if (newUserInfo.getRevisionStreak() != null) user.setRevisionStreak(newUserInfo.getRevisionStreak());
        return saveUser(user);
    }

    public User getFullUserById(Long id) {
        return userRepo.findById(id)
                .orElseThrow(() -> new UserNotFoundException("User by id " + id + " not found"));
    }

    public void deleteUserById(Long id) {
        userRepo.deleteById(id);
    }

    public List<QuestionSetDTO> getCreatedQuestionSetsById(Long id) {
        return getFullUserById(id).getCreatedQuestionSet().stream().map(QuestionSetDTO::new).toList();
    }

    public List<QuestionSetDTO> getSavedQuestionSetsById(Long id) {
        return getFullUserById(id).getSavedQuestionSet().stream().map(QuestionSetDTO::new).toList();
    }

    public QuestionSetDTO addSavedSetToUserByIds(Long userId, Long setId) {
        User user = getFullUserById(userId);
        QuestionSet set = questionSetService.findQuestionSetById(setId);
        user.getSavedQuestionSet().add(set);
        userRepo.save(user);
        return new QuestionSetDTO(set);
    }

    public QuestionSetDTO removeSavedSetFromUserByIds(Long userId, Long setId) {
        User user = getFullUserById(userId);
        QuestionSet set = questionSetService.findQuestionSetById(setId);
        user.getSavedQuestionSet().remove(set);
        userRepo.save(user);
        return new QuestionSetDTO(set);
    }

    public List<UserDTO> searchUserByUsername(String username) {
        return userRepo.findByUsernameContains(username)
                .stream().map(UserDTO::new).toList();
    }

    public List<QuestionSetDTO> getPublicCreatedSetsByUserId(Long userId) {
        return userRepo.findByIdAndCreatedQuestionSetIsPublicTrue(userId)
                .stream().map(QuestionSetDTO::new).toList();
    }

    public User findByUsername(String identity) {
        return userRepo.findByUsername(identity)
                .orElseThrow(() -> new UserNotFoundException("User with username '" + identity + "' not found"));
    }

    public boolean existsByUsername(String username) {
        return userRepo.findByUsername(username).isPresent();
    }

    public User findByEmail(String identity) {
        return userRepo.findByEmail(identity)
                .orElseThrow(() -> new UserNotFoundException("User with email '" + identity + "' not found"));
    }

    public boolean existsByEmail(String email) {
        return userRepo.findByEmail(email).isPresent();
    }
}
