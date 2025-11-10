package group4.quizzion.model;

import jakarta.persistence.Entity;
import jakarta.persistence.ManyToMany;

import java.util.HashSet;
import java.util.Set;

@Entity
public class Tag extends BaseEntity {

    private String name;

    @ManyToMany(mappedBy = "tags")
    private Set<QuestionSet> tagedQuestionSets = new HashSet<>();

    public Tag() {}

    public Tag(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Set<QuestionSet> getTagedQuestionSets() {
        return tagedQuestionSets;
    }

    public void addTagedQuestionSet(QuestionSet questionSet) {
        tagedQuestionSets.add(questionSet);
    }

    public void removeTagedQuestionSet(QuestionSet questionSet) {
        tagedQuestionSets.remove(questionSet);
    }

    @Override
    public String toString() {
        return "Set{" +
                "id = " + id +
                ", name = '" + name + "'" +
                "}";

    }
}
