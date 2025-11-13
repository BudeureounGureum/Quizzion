package group4.quizzion.controller;

import group4.quizzion.dto.QuestionSetDTO;
import group4.quizzion.model.Tag;
import group4.quizzion.service.TagService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tag")
public class TagController {

    private final TagService tagService;

    public TagController(TagService tagService) {
        this.tagService = tagService;
    }

    @GetMapping
    public ResponseEntity<List<Tag>> getAllTags() {
        return ResponseEntity.ok(tagService.findAllTags());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Tag> getTagById(@PathVariable Long id) {
        return ResponseEntity.ok(tagService.findTagById(id));
    }

    @PostMapping("/add")
    public ResponseEntity<Tag> addTag(@RequestBody Tag tag) {
        return new ResponseEntity<>(tagService.updateTag(tag), HttpStatus.CREATED);
    }

    @PutMapping("/update")
    public ResponseEntity<Tag> updateTag(@RequestBody Tag tag) {
        return ResponseEntity.ok(tagService.updateTag(tag));
    }

    @DeleteMapping("/{id}/delete")
    public ResponseEntity<?> deleteTag(@PathVariable Long id) {
        tagService.deleteTagById(id);
        return new ResponseEntity<>(HttpStatus.OK);
    }

    @GetMapping("/{id}/questionsets")
    public ResponseEntity<List<QuestionSetDTO>> getTaggedQuestionSetsByTagId(@PathVariable Long id) {
        return ResponseEntity.ok(tagService.findTaggedQuestionSetsById(id));
    }
}