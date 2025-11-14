package group4.quizzion.model;

import jakarta.persistence.*;

import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "Users")
public class User extends BaseEntity {

    private String username;
    private String password;
    private String email;
    private Integer revisionStreak = 0;

    @OneToMany(mappedBy = "creator")
    private Set<QuestionSet> createdQuestionSet = new HashSet<>();

    @ManyToMany
    @JoinTable(
            name = "user_saved_set",
            joinColumns = @JoinColumn(name = "user_id"),
            inverseJoinColumns = @JoinColumn(name = "set_id")
    )
    private Set<QuestionSet> savedQuestionSet = new HashSet<>();


    public User(){}

    public User(String username, String password, String email, Integer revisionStreak) {
        this.username = username;
        this.password = password;
        this.email = email;
        this.revisionStreak = revisionStreak != null ? revisionStreak : 0;
    }

    public User(String username, String password, String email) {
        this.username = username;
        this.password = password;
        this.email = email;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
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

    public Set<QuestionSet> getCreatedQuestionSet() {
        return createdQuestionSet;
    }

    public void addCreatedQuestionSet(QuestionSet questionSet) {
        createdQuestionSet.add(questionSet);
    }

    public void removeCreatedQuestionSet(QuestionSet questionSet) {
        createdQuestionSet.remove(questionSet);
    }

    public Set<QuestionSet> getSavedQuestionSet() {
        return savedQuestionSet;
    }

    public void addSavedQuestionSet(QuestionSet questionSet) {
        savedQuestionSet.add(questionSet);
    }

    public void removeSavedQuestionSet(QuestionSet questionSet) {
        savedQuestionSet.remove(questionSet);
    }

    @Override
    public String toString() {
        return "User{" +
                "id = " + id +
                ", username = '" + username + "'" +
                ", password = '" + password + "'" +
                ", email = '" + email + "'" +
                ", revisionStreak = " + revisionStreak +
                "}";
    }
}

