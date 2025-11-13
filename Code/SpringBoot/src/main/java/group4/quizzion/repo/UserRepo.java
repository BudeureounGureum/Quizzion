package group4.quizzion.repo;

import group4.quizzion.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserRepo extends JpaRepository<User, Long> {
    List<User> findByUsernameContains(String username);
}
