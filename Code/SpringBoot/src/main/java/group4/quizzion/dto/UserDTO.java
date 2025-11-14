package group4.quizzion.dto;

import group4.quizzion.model.User;

public class UserDTO {

    private Long id;
    private String username;
    private String email;
    private Integer revisionStreak;

    public UserDTO(){}

    public UserDTO(Long id, String username, String email, Integer revisionStreak) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.revisionStreak = revisionStreak;
    }

    public UserDTO(User user) {
        this(user.getId(), user.getUsername(), user.getEmail(), user.getRevisionStreak());
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public Integer getRevisionStreak() {
        return revisionStreak;
    }

    public void setRevisionStreak(Integer revisionStreak) {
        this.revisionStreak = revisionStreak;
    }
}
