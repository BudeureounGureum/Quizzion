package group4.quizzion.service;

import group4.quizzion.dto.QuestionSetDTO;
import group4.quizzion.error.TagNotFoundException;
import group4.quizzion.model.Tag;
import group4.quizzion.repo.TagRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TagService {

    private final TagRepo tagRepo;

    @Autowired
    public TagService(TagRepo tagRepo) {
        this.tagRepo = tagRepo;
    }

    public List<Tag> findAllTags() {
        return tagRepo.findAll();
    }

    public Tag findTagById(Long id) {
        return tagRepo.findById(id)
                .orElseThrow(() -> new TagNotFoundException("Tag by id " + id + " not found"));
    }

    public Tag updateTag(Tag tag) {
        return tagRepo.save(tag);
    }

    public void deleteTagById(Long id) {
        tagRepo.deleteById(id);
    }

    public List<QuestionSetDTO> findTaggedQuestionSetsById(Long tagId) {
        return findTagById(tagId).getTaggedQuestionSets()
                .stream().map(QuestionSetDTO::new).toList();
    }
}