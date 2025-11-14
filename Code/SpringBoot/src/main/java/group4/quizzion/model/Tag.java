package group4.quizzion.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.Entity;
import jakarta.persistence.ManyToMany;

import java.util.HashSet;
import java.util.Set;

@Entity
public class Tag extends BaseEntity {

    private String name;

    @JsonIgnore
    @ManyToMany(mappedBy = "tags")
    private Set<QuestionSet> taggedQuestionSets = new HashSet<>();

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

    public Set<QuestionSet> getTaggedQuestionSets() {
        return taggedQuestionSets;
    }

    public void addTaggedQuestionSet(QuestionSet questionSet) {
        taggedQuestionSets.add(questionSet);
    }

    public void removeTaggedQuestionSet(QuestionSet questionSet) {
        taggedQuestionSets.remove(questionSet);
    }

    @Override
    public String toString() {
        return "Set{" +
                "id = " + id +
                ", name = '" + name + "'" +
                "}";
    }
}
