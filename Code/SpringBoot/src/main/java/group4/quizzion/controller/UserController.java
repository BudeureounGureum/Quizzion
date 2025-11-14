package group4.quizzion.controller;

import group4.quizzion.dto.QuestionSetDTO;
import group4.quizzion.dto.UserDTO;
import group4.quizzion.model.User;
import group4.quizzion.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        return ResponseEntity.ok(userService.findAllUsers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserDTO> getUserById(@PathVariable Long id) {
        return ResponseEntity.ok(new UserDTO(userService.getFullUserById(id)));
    }

    @PostMapping("/add")
    public ResponseEntity<UserDTO> addUser(@RequestBody User user) {
        return new ResponseEntity<>(userService.saveUser(user), HttpStatus.CREATED);
    }

    @PutMapping("/update")
    public ResponseEntity<UserDTO> updateUser(@RequestBody UserDTO user) {
        return ResponseEntity.ok(userService.updateUser(user));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        userService.deleteUserById(id);
        return new ResponseEntity<>(HttpStatus.OK);

    }

    @GetMapping("/{id}/createdSets")
    public ResponseEntity<List<QuestionSetDTO>> getUserCreatedSetsById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getCreatedQuestionSetsById(id));
    }

    @GetMapping("/{id}/savedSets")
    public ResponseEntity<List<QuestionSetDTO>> getUserSavedSetsById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getSavedQuestionSetsById(id));
    }

    @PatchMapping("{userId}/addSavedSet/{setId}")
    public ResponseEntity<QuestionSetDTO> addSavedSetToUserByIds(@PathVariable Long userId, @PathVariable Long setId) {
        return ResponseEntity.ok(userService.addSavedSetToUserByIds(userId, setId));
    }

    @PatchMapping("{userId}/removeSavedSet/{setId}")
    public ResponseEntity<QuestionSetDTO> removeSavedSetToUserByIds(@PathVariable Long userId, @PathVariable Long setId) {
        return ResponseEntity.ok(userService.removeSavedSetFromUserByIds(userId, setId));
    }

    @GetMapping("/{id}/publicSets")
    public ResponseEntity<List<QuestionSetDTO>> getUserPublicCreatedSetsById(@PathVariable Long id) {
        return ResponseEntity.ok(userService.getPublicCreatedSetsByUserId(id));
    }

    @GetMapping("/search={username}")
    public ResponseEntity<List<UserDTO>> searchUserByUsername(@PathVariable String username) {
        return ResponseEntity.ok(userService.searchUserByUsername(username));
    }
}
