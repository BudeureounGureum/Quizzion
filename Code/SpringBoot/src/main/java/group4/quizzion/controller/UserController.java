package group4.quizzion.controller;

import group4.quizzion.model.QuestionSet;
import group4.quizzion.model.User;
import group4.quizzion.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/user")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.findAllUsers();
        return new ResponseEntity<>(users, HttpStatus.OK);
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return new ResponseEntity<User>(userService.getUserById(id), HttpStatus.OK);
    }

    @PostMapping("/add")
    public ResponseEntity<User> addUser(@RequestBody User user) {
        return new ResponseEntity<>(userService.updateUser(user), HttpStatus.CREATED);
    }

    @PutMapping("/update")
    public ResponseEntity<User> updateUser(@RequestBody User user) {
        return new ResponseEntity<>(userService.updateUser(user), HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        userService.deleteUserById(id);
        return new ResponseEntity<>(HttpStatus.OK);

    }

    @GetMapping("/{id}/createdSets")
    public ResponseEntity<Set<QuestionSet>> getUserCreatedSetsById(@PathVariable Long id) {
        return new ResponseEntity<>(userService.getCreatedQuestionSetsById(id), HttpStatus.OK);
    }

    @GetMapping("/{id}/savedSets")
    public ResponseEntity<Set<QuestionSet>> getUserSavedSetsById(@PathVariable Long id) {
        return new ResponseEntity<>(userService.getSavedQuestionSetsById(id), HttpStatus.OK);
    }

}
