package group4.quizzion.dto;

import group4.quizzion.model.QuestionSet;

public class QuestionSetDTO {

    private Long id;
    private String title;
    private String lesson;
    private Boolean isPublic;
    private Long idCreator;
    private Long views;
    private Long saves;

    public QuestionSetDTO() {}

    public QuestionSetDTO(Long id, String title, String lesson, Boolean isPublic, Long idCreator, Long views, Long saves) {
        this.id = id;
        this.title = title;
        this.lesson = lesson;
        this.isPublic = isPublic;
        this.idCreator = idCreator;
        this.views = views;
        this.saves = saves;
    }

    public QuestionSetDTO(QuestionSet questionSet) {
        this.id = questionSet.getId();
        this.title = questionSet.getTitle();
        this.lesson = questionSet.getLesson();
        this.isPublic = questionSet.getIsPublic();
        this.idCreator = questionSet.getCreator().getId();
        this.views = questionSet.getViews();
        this.saves = (long) questionSet.getUsersSave().size();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getLesson() {
        return lesson;
    }

    public void setLesson(String lesson) {
        this.lesson = lesson;
    }

    public Boolean getIsPublic() {
        return isPublic;
    }

    public void setIsPublic(Boolean isPublic) {
        this.isPublic = isPublic;
    }

    public Long getIdCreator() {
        return idCreator;
    }

    public void setIdCreator(Long idCreator) {
        this.idCreator = idCreator;
    }

    public Long getViews() {
        return views;
    }

    public void setViews(Long views) {
        this.views = views;
    }

    public Long getSaves() {
        return saves;
    }

    public void setSaves(Long saves) {
        this.saves = saves;
    }
}
