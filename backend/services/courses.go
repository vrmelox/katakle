package services

import (
	"errors"

	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/models"
	"github.com/google/uuid"
	"gorm.io/gorm"
	"github.com/gosimple/slug"
)

type CourseService struct {
	db *gorm.DB
}

func NewCourseService(db *gorm.DB) *CourseService {
	return &CourseService{db: db}
}

// ============================
// COURSE CRUD
// ============================

func (s *CourseService) GetAllCourses(page, limit int, instructorID *uint, published *bool) ([]models.Course, int, error) {
	var total int64
	var courses []models.Course
	offset := (page - 1) * limit

	query := s.db.Model(&models.Course{}).Preload("Instructor").Preload("Domain").Preload("Chapters")

	// Filtres optionnels
	if instructorID != nil {
		query = query.Where("instructor_id = ?", *instructorID)
	}
	if published != nil {
		query = query.Where("published = ?", *published)
	}

	// Compter le total
	if err := query.Count(&total).Error; err != nil {
		return nil, 0, err
	}

	// Récupérer les cours
	if err := query.Limit(limit).Offset(offset).Order("created_at DESC").Find(&courses).Error; err != nil {
		return nil, 0, err
	}

	return courses, int(total), nil
}

func (s *CourseService) GetCourseByUUID(uuid string) (*models.Course, error) {
	var course models.Course

	err := s.db.Preload("Instructor").Preload("Domain").Preload("Chapters.SubChapters.Resources").
		Where("uuid = ?", uuid).First(&course).Error

	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, errors.New("course not found")
	}

	if err != nil {
		return nil, err
	}

	return &course, nil
}

func (s *CourseService) CreateCourse(instructorID uint, req models.CourseCreateRequest) (*models.Course, error) {
	// Créer le slug
	courseSlug := slug.Make(req.Title)

	// Vérifier si le slug existe déjà
	var existingCourse models.Course
	if err := s.db.Where("slug = ?", courseSlug).First(&existingCourse).Error; err == nil {
		// Slug existe, ajouter un suffixe
		courseSlug = courseSlug + "-" + uuid.New().String()[:8]
	}

	course := models.Course{
		Slug:             courseSlug,
		Title:            req.Title,
		Description:      req.Description,
		InstructorID:     instructorID,
		DomainID:         req.DomainID,
		CoverImage:       req.CoverImage,
		CoverVideo:       req.CoverVideo,
		Type:             req.Type,
		Level:            req.Level,
		Price:            req.Price,
		DiscountPrice:    req.DiscountPrice,
		Language:         req.Language,
		Duration:         req.Duration,
		WhatYouWillLearn: req.WhatYouWillLearn,
		Prerequisites:    req.Prerequisites,
		Audiences:        req.Audiences,
		Materials:        req.Materials,
		Published:        false, // Par défaut en draft
	}

	if err := s.db.Create(&course).Error; err != nil {
		return nil, err
	}

	// Recharger avec les relations
	if err := s.db.Preload("Instructor").Preload("Domain").First(&course, course.ID).Error; err != nil {
		return nil, err
	}

	return &course, nil
}

func (s *CourseService) UpdateCourse(courseUUID string, instructorID uint, req models.CourseUpdateRequest) (*models.Course, error) {
	var course models.Course

	// Vérifier que le cours existe et appartient à l'instructeur
	if err := s.db.Where("uuid = ? AND instructor_id = ?", courseUUID, instructorID).First(&course).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, errors.New("course not found or unauthorized")
		}
		return nil, err
	}

	// Mettre à jour les champs non nuls
	updates := make(map[string]interface{})

	if req.Title != "" {
		updates["title"] = req.Title
		updates["slug"] = slug.Make(req.Title)
	}
	if req.Description != "" {
		updates["description"] = req.Description
	}
	if req.DomainID != 0 {
		updates["domain_id"] = req.DomainID
	}
	if req.CoverImage != "" {
		updates["cover_image"] = req.CoverImage
	}
	if req.CoverVideo != "" {
		updates["cover_video"] = req.CoverVideo
	}
	if req.Type != "" {
		updates["type"] = req.Type
	}
	if req.Level != "" {
		updates["level"] = req.Level
	}
	if req.Price != 0 {
		updates["price"] = req.Price
	}
	if req.DiscountPrice != 0 {
		updates["discount_price"] = req.DiscountPrice
	}
	if req.Language != "" {
		updates["language"] = req.Language
	}
	if req.Duration != "" {
		updates["duration"] = req.Duration
	}
	if req.Published != nil {
		updates["published"] = *req.Published
	}
	if req.WhatYouWillLearn != nil {
		updates["what_you_will_learn"] = req.WhatYouWillLearn
	}
	if req.Prerequisites != nil {
		updates["prerequisites"] = req.Prerequisites
	}
	if req.Audiences != nil {
		updates["audiences"] = req.Audiences
	}
	if req.Materials != nil {
		updates["materials"] = req.Materials
	}

	if err := s.db.Model(&course).Updates(updates).Error; err != nil {
		return nil, err
	}

	// Recharger avec les relations
	if err := s.db.Preload("Instructor").Preload("Domain").First(&course, course.ID).Error; err != nil {
		return nil, err
	}

	return &course, nil
}

func (s *CourseService) DeleteCourse(courseUUID string, instructorID uint) error {
	var course models.Course

	if err := s.db.Where("uuid = ? AND instructor_id = ?", courseUUID, instructorID).First(&course).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return errors.New("course not found or unauthorized")
		}
		return err
	}

	// Soft delete (GORM)
	return s.db.Delete(&course).Error
}

// ============================
// CHAPTER CRUD
// ============================

func (s *CourseService) CreateChapter(courseUUID string, instructorID uint, req models.ChapterCreateRequest) (*models.Chapter, error) {
	var course models.Course

	// Vérifier que le cours existe et appartient à l'instructeur
	if err := s.db.Where("uuid = ? AND instructor_id = ?", courseUUID, instructorID).First(&course).Error; err != nil {
		return nil, errors.New("course not found or unauthorized")
	}

	// Créer le slug
	chapterSlug := slug.Make(req.Title)

	chapter := models.Chapter{
		Slug:        chapterSlug,
		CourseID:    course.ID,
		Title:       req.Title,
		Description: req.Description,
		OrderNumber: req.OrderNumber,
	}

	if err := s.db.Create(&chapter).Error; err != nil {
		return nil, err
	}

	return &chapter, nil
}

func (s *CourseService) UpdateChapter(chapterUUID string, instructorID uint, req models.ChapterUpdateRequest) (*models.Chapter, error) {
	var chapter models.Chapter

	// Vérifier ownership via le cours
	if err := s.db.Joins("JOIN courses ON courses.id = chapters.course_id").
		Where("chapters.uuid = ? AND courses.instructor_id = ?", chapterUUID, instructorID).
		First(&chapter).Error; err != nil {
		return nil, errors.New("chapter not found or unauthorized")
	}

	updates := make(map[string]interface{})

	if req.Title != "" {
		updates["title"] = req.Title
		updates["slug"] = slug.Make(req.Title)
	}
	if req.Description != "" {
		updates["description"] = req.Description
	}
	if req.OrderNumber != 0 {
		updates["order_number"] = req.OrderNumber
	}

	if err := s.db.Model(&chapter).Updates(updates).Error; err != nil {
		return nil, err
	}

	return &chapter, nil
}

func (s *CourseService) DeleteChapter(chapterUUID string, instructorID uint) error {
	var chapter models.Chapter

	if err := s.db.Joins("JOIN courses ON courses.id = chapters.course_id").
		Where("chapters.uuid = ? AND courses.instructor_id = ?", chapterUUID, instructorID).
		First(&chapter).Error; err != nil {
		return errors.New("chapter not found or unauthorized")
	}

	return s.db.Delete(&chapter).Error
}

func (s *CourseService) GetChaptersByCourse(courseUUID string) ([]models.Chapter, error) {
	var course models.Course
	
	if err := s.db.Where("uuid = ?", courseUUID).First(&course).Error; err != nil {
		return nil, errors.New("course not found")
	}

	var chapters []models.Chapter
	if err := s.db.Where("course_id = ?", course.ID).
		Preload("SubChapters.Resources").
		Order("order_number ASC").
		Find(&chapters).Error; err != nil {
		return nil, err
	}

	return chapters, nil
}

// ============================
// SUB CHAPTER CRUD
// ============================

func (s *CourseService) CreateSubChapter(chapterUUID string, instructorID uint, req models.SubChapterCreateRequest) (*models.SubChapter, error) {
	var chapter models.Chapter

	// Vérifier ownership
	if err := s.db.Joins("JOIN courses ON courses.id = chapters.course_id").
		Where("chapters.uuid = ? AND courses.instructor_id = ?", chapterUUID, instructorID).
		First(&chapter).Error; err != nil {
		return nil, errors.New("chapter not found or unauthorized")
	}

	subChapterSlug := slug.Make(req.Title)

	subChapter := models.SubChapter{
		Slug:        subChapterSlug,
		ChapterID:   chapter.ID,
		Title:       req.Title,
		Description: req.Description,
		OrderNumber: req.OrderNumber,
	}

	if err := s.db.Create(&subChapter).Error; err != nil {
		return nil, err
	}

	return &subChapter, nil
}

func (s *CourseService) DeleteSubChapter(subChapterUUID string, instructorID uint) error {
	var subChapter models.SubChapter

	if err := s.db.Joins("JOIN chapters ON chapters.id = sub_chapters.chapter_id").
		Joins("JOIN courses ON courses.id = chapters.course_id").
		Where("sub_chapters.uuid = ? AND courses.instructor_id = ?", subChapterUUID, instructorID).
		First(&subChapter).Error; err != nil {
		return errors.New("sub-chapter not found or unauthorized")
	}

	return s.db.Delete(&subChapter).Error
}

// ============================
// RESOURCE CRUD
// ============================

func (s *CourseService) CreateResource(subChapterUUID string, instructorID uint, req models.ResourceCreateRequest) (*models.Resource, error) {
	var subChapter models.SubChapter

	// Vérifier ownership
	if err := s.db.Joins("JOIN chapters ON chapters.id = sub_chapters.chapter_id").
		Joins("JOIN courses ON courses.id = chapters.course_id").
		Where("sub_chapters.uuid = ? AND courses.instructor_id = ?", subChapterUUID, instructorID).
		First(&subChapter).Error; err != nil {
		return nil, errors.New("sub-chapter not found or unauthorized")
	}

	resource := models.Resource{
		SubChapterID: subChapter.ID,
		Title:        req.Title,
		Description:  req.Description,
		URL:          req.URL,
		Duration:     req.Duration,
		Type:         req.Type,
		OrderNumber:  req.OrderNumber,
		Mandatory:    req.Mandatory,
	}

	if err := s.db.Create(&resource).Error; err != nil {
		return nil, err
	}

	return &resource, nil
}

func (s *CourseService) DeleteResource(resourceID uint, instructorID uint) error {
	var resource models.Resource

	if err := s.db.Joins("JOIN sub_chapters ON sub_chapters.id = resources.sub_chapter_id").
		Joins("JOIN chapters ON chapters.id = sub_chapters.chapter_id").
		Joins("JOIN courses ON courses.id = chapters.course_id").
		Where("resources.id = ? AND courses.instructor_id = ?", resourceID, instructorID).
		First(&resource).Error; err != nil {
		return errors.New("resource not found or unauthorized")
	}

	return s.db.Delete(&resource).Error
}

func (s *CourseService) GetUserIDFromUUID(userUUID uuid.UUID) (uint, error) {
	var user models.User
	
	err := s.db.Where("uuid = ?", userUUID).Select("id").First(&user).Error
	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return 0, errors.New("user not found")
		}
		return 0, err
	}
	
	return uint(user.ID), nil
}