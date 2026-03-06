package models

import (
	"time"
	"github.com/google/uuid"
	"gorm.io/datatypes"
	"gorm.io/gorm"
)

type CourseType string
type CourseLevel string
type ResourceType string
type ExerciseType string

const (
	CoursePremium     CourseType  = "premium"
	CourseFree        CourseType  = "free"
	CourseSubscription CourseType = "subscription"
	
	CourseLevelBeginner      CourseLevel = "beginner"
	CourseLevelIntermediate  CourseLevel = "intermediate"
	CourseLevelAdvanced      CourseLevel = "advanced"
	
	ResourceVideo    ResourceType = "video"
	ResourceText     ResourceType = "text"
	ResourceDocument ResourceType = "document"
	ResourceImage    ResourceType = "image"
	
	ExerciseMultipleChoice ExerciseType = "multiple_choice"
	ExerciseText           ExerciseType = "text"
	ExerciseCode           ExerciseType = "code"
)

// ============================
// COURSE
// ============================

type Course struct {
	ID             uint         `gorm:"primaryKey" json:"id"`
	UUID           uuid.UUID    `gorm:"type:uuid;default:gen_random_uuid();unique;not null" json:"uuid"`
	Slug           string       `gorm:"type:varchar(255);unique;not null" json:"slug"`
	Title          string       `gorm:"type:varchar(255);not null" json:"title"`
	Description    string       `gorm:"type:text" json:"description"`
	InstructorID   uint         `gorm:"not null" json:"instructor_id"`
	DomainID       uint         `gorm:"not null" json:"domain_id"`
	CoverImage     string       `gorm:"type:text" json:"cover_image"`
	CoverVideo     string       `gorm:"type:text" json:"cover_video"`
	Type           CourseType   `gorm:"type:varchar(50);default:'premium'" json:"type"`
	Level          CourseLevel  `gorm:"type:varchar(50);default:'beginner'" json:"level"`
	Price          float64      `gorm:"type:decimal(10,2);default:0" json:"price"`
	DiscountPrice  float64      `gorm:"type:decimal(10,2);default:0" json:"discount_price"`
	Published      bool         `gorm:"default:false" json:"published"`
	Language       string       `gorm:"type:varchar(50)" json:"language"`
	Duration       string       `gorm:"type:varchar(50)" json:"duration"` // "3h 42m"
	
	// Arrays stored as JSONB
	WhatYouWillLearn datatypes.JSONSlice[string] `gorm:"type:jsonb" json:"what_you_will_learn"`
	Prerequisites    datatypes.JSONSlice[string] `gorm:"type:jsonb" json:"prerequisites"`
	Audiences        datatypes.JSONSlice[string] `gorm:"type:jsonb" json:"audiences"`
	Materials        datatypes.JSONSlice[string] `gorm:"type:jsonb" json:"materials"`
	
	// Relations
	Instructor  User      `gorm:"foreignKey:InstructorID" json:"instructor,omitempty"`
	Domain      Domain    `gorm:"foreignKey:DomainID" json:"domain,omitempty"`
	Chapters    []Chapter `gorm:"foreignKey:CourseID" json:"chapters,omitempty"`
	
	CreatedAt   time.Time      `json:"created_at"`
	UpdatedAt   time.Time      `json:"updated_at"`
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"-"`
}

type CourseCreateRequest struct {
	Title            string      `json:"title" binding:"required,min=3,max=255"`
	Description      string      `json:"description" binding:"required"`
	DomainID         uint        `json:"domain_id" binding:"required"`
	CoverImage       string      `json:"cover_image"`
	CoverVideo       string      `json:"cover_video"`
	Type             CourseType  `json:"type" binding:"required,oneof=premium free subscription"`
	Level            CourseLevel `json:"level" binding:"required,oneof=beginner intermediate advanced"`
	Price            float64     `json:"price"`
	DiscountPrice    float64     `json:"discount_price"`
	Language         string      `json:"language" binding:"required"`
	Duration         string      `json:"duration"`
	WhatYouWillLearn []string    `json:"what_you_will_learn"`
	Prerequisites    []string    `json:"prerequisites"`
	Audiences        []string    `json:"audiences"`
	Materials        []string    `json:"materials"`
}

type CourseUpdateRequest struct {
	Title            string      `json:"title" binding:"omitempty,min=3,max=255"`
	Description      string      `json:"description"`
	DomainID         uint        `json:"domain_id"`
	CoverImage       string      `json:"cover_image"`
	CoverVideo       string      `json:"cover_video"`
	Type             CourseType  `json:"type" binding:"omitempty,oneof=premium free subscription"`
	Level            CourseLevel `json:"level" binding:"omitempty,oneof=beginner intermediate advanced"`
	Price            float64     `json:"price"`
	DiscountPrice    float64     `json:"discount_price"`
	Language         string      `json:"language"`
	Duration         string      `json:"duration"`
	Published        *bool       `json:"published"` // Pointer pour différencier null de false
	WhatYouWillLearn []string    `json:"what_you_will_learn"`
	Prerequisites    []string    `json:"prerequisites"`
	Audiences        []string    `json:"audiences"`
	Materials        []string    `json:"materials"`
}

type CourseResponse struct {
	UUID             uuid.UUID   `json:"uuid"`
	Slug             string      `json:"slug"`
	Title            string      `json:"title"`
	Description      string      `json:"description"`
	CoverImage       string      `json:"cover_image"`
	CoverVideo       string      `json:"cover_video"`
	Type             CourseType  `json:"type"`
	Level            CourseLevel `json:"level"`
	Price            float64     `json:"price"`
	DiscountPrice    float64     `json:"discount_price"`
	Published        bool        `json:"published"`
	Language         string      `json:"language"`
	Duration         string      `json:"duration"`
	WhatYouWillLearn []string    `json:"what_you_will_learn"`
	Prerequisites    []string    `json:"prerequisites"`
	Audiences        []string    `json:"audiences"`
	Materials        []string    `json:"materials"`
	Instructor       UserResponse `json:"instructor"`
	Domain           DomainResponse `json:"domain"`
	ChaptersCount    int         `json:"chapters_count"`
	CreatedAt        time.Time   `json:"created_at"`
	UpdatedAt        time.Time   `json:"updated_at"`
}

func (c *Course) ToResponse() CourseResponse {
	return CourseResponse{
		UUID:             c.UUID,
		Slug:             c.Slug,
		Title:            c.Title,
		Description:      c.Description,
		CoverImage:       c.CoverImage,
		CoverVideo:       c.CoverVideo,
		Type:             c.Type,
		Level:            c.Level,
		Price:            c.Price,
		DiscountPrice:    c.DiscountPrice,
		Published:        c.Published,
		Language:         c.Language,
		Duration:         c.Duration,
		WhatYouWillLearn: c.WhatYouWillLearn,
		Prerequisites:    c.Prerequisites,
		Audiences:        c.Audiences,
		Materials:        c.Materials,
		Instructor:       c.Instructor.ToResponse(),
		Domain:           c.Domain.ToResponse(),
		ChaptersCount:    len(c.Chapters),
		CreatedAt:        c.CreatedAt,
		UpdatedAt:        c.UpdatedAt,
	}
}



// ============================
// CHAPTER
// ============================

type Chapter struct {
	ID           uint        `gorm:"primaryKey" json:"id"`
	UUID         uuid.UUID   `gorm:"type:uuid;default:gen_random_uuid();unique;not null" json:"uuid"`
	Slug         string      `gorm:"type:varchar(255);not null" json:"slug"`
	CourseID     uint        `gorm:"not null" json:"course_id"`
	Title        string      `gorm:"type:varchar(255);not null" json:"title"`
	Description  string      `gorm:"type:text" json:"description"`
	OrderNumber  int         `gorm:"not null" json:"order_number"`
	
	// Relations
	Course       Course       `gorm:"foreignKey:CourseID" json:"course,omitempty"`
	SubChapters  []SubChapter `gorm:"foreignKey:ChapterID" json:"sub_chapters,omitempty"`
	
	CreatedAt    time.Time      `json:"created_at"`
	UpdatedAt    time.Time      `json:"updated_at"`
	DeletedAt    gorm.DeletedAt `gorm:"index" json:"-"`
}

type ChapterCreateRequest struct {
	Title       string `json:"title" binding:"required,min=3,max=255"`
	Description string `json:"description"`
	OrderNumber int    `json:"order_number" binding:"required"`
}

type ChapterUpdateRequest struct {
	Title       string `json:"title" binding:"omitempty,min=3,max=255"`
	Description string `json:"description"`
	OrderNumber int    `json:"order_number"`
}

type ChapterResponse struct {
	UUID            uuid.UUID          `json:"uuid"`
	Slug            string             `json:"slug"`
	Title           string             `json:"title"`
	Description     string             `json:"description"`
	OrderNumber     int                `json:"order_number"`
	SubChapters     []SubChapterResponse `json:"sub_chapters,omitempty"`
	SubChaptersCount int               `json:"sub_chapters_count"`
	CreatedAt       time.Time          `json:"created_at"`
	UpdatedAt       time.Time          `json:"updated_at"`
}

func (ch *Chapter) ToResponse() ChapterResponse {
	subChapters := make([]SubChapterResponse, 0)
	for _, sc := range ch.SubChapters {
		subChapters = append(subChapters, sc.ToResponse())
	}
	
	return ChapterResponse{
		UUID:             ch.UUID,
		Slug:             ch.Slug,
		Title:            ch.Title,
		Description:      ch.Description,
		OrderNumber:      ch.OrderNumber,
		SubChapters:      subChapters,
		SubChaptersCount: len(ch.SubChapters),
		CreatedAt:        ch.CreatedAt,
		UpdatedAt:        ch.UpdatedAt,
	}
}

// ============================
// SUB CHAPTER
// ============================

type SubChapter struct {
	ID           uint         `gorm:"primaryKey" json:"id"`
	UUID         uuid.UUID    `gorm:"type:uuid;default:gen_random_uuid();unique;not null" json:"uuid"`
	Slug         string       `gorm:"type:varchar(255);not null" json:"slug"`
	ChapterID    uint         `gorm:"not null" json:"chapter_id"`
	Title        string       `gorm:"type:varchar(255);not null" json:"title"`
	Description  string       `gorm:"type:text" json:"description"`
	OrderNumber  int          `gorm:"not null" json:"order_number"`
	
	// Relations
	Chapter      Chapter      `gorm:"foreignKey:ChapterID" json:"chapter,omitempty"`
	Resources    []Resource   `gorm:"foreignKey:SubChapterID" json:"resources,omitempty"`
	Exercises    []Exercise   `gorm:"foreignKey:SubChapterID" json:"exercises,omitempty"`
	
	CreatedAt    time.Time      `json:"created_at"`
	UpdatedAt    time.Time      `json:"updated_at"`
	DeletedAt    gorm.DeletedAt `gorm:"index" json:"-"`
}

type SubChapterCreateRequest struct {
	Title       string `json:"title" binding:"required,min=3,max=255"`
	Description string `json:"description"`
	OrderNumber int    `json:"order_number" binding:"required"`
}

type SubChapterUpdateRequest struct {
	Title       string `json:"title" binding:"omitempty,min=3,max=255"`
	Description string `json:"description"`
	OrderNumber int    `json:"order_number"`
}

type SubChapterResponse struct {
	UUID            uuid.UUID          `json:"uuid"`
	Slug            string             `json:"slug"`
	Title           string             `json:"title"`
	Description     string             `json:"description"`
	OrderNumber     int                `json:"order_number"`
	Resources       []ResourceResponse `json:"resources,omitempty"`
	ResourcesCount  int                `json:"resources_count"`
	CreatedAt       time.Time          `json:"created_at"`
	UpdatedAt       time.Time          `json:"updated_at"`
}

func (sc *SubChapter) ToResponse() SubChapterResponse {
	resources := make([]ResourceResponse, 0)
	for _, r := range sc.Resources {
		resources = append(resources, r.ToResponse())
	}
	
	return SubChapterResponse{
		UUID:           sc.UUID,
		Slug:           sc.Slug,
		Title:          sc.Title,
		Description:    sc.Description,
		OrderNumber:    sc.OrderNumber,
		Resources:      resources,
		ResourcesCount: len(sc.Resources),
		CreatedAt:      sc.CreatedAt,
		UpdatedAt:      sc.UpdatedAt,
	}
}

// ============================
// RESOURCE
// ============================

type Resource struct {
	ID            uint         `gorm:"primaryKey" json:"id"`
	SubChapterID  uint         `gorm:"not null" json:"sub_chapter_id"`
	Title         string       `gorm:"type:varchar(255);not null" json:"title"`
	Description   string       `gorm:"type:text" json:"description"`
	URL           string       `gorm:"type:varchar(255)" json:"url"`
	Duration      int          `json:"duration"` // en secondes
	Type          ResourceType `gorm:"type:varchar(50);default:'document'" json:"type"`
	OrderNumber   int          `gorm:"not null" json:"order_number"`
	Mandatory     bool         `gorm:"default:false" json:"mandatory"`
	
	// Relations
	SubChapter    SubChapter `gorm:"foreignKey:SubChapterID" json:"sub_chapter,omitempty"`
	
	CreatedAt     time.Time      `json:"created_at"`
	UpdatedAt     time.Time      `json:"updated_at"`
	DeletedAt     gorm.DeletedAt `gorm:"index" json:"-"`
}

type ResourceCreateRequest struct {
	Title       string       `json:"title" binding:"required"`
	Description string       `json:"description"`
	URL         string       `json:"url"`
	Duration    int          `json:"duration"`
	Type        ResourceType `json:"type" binding:"required,oneof=video text document image"`
	OrderNumber int          `json:"order_number" binding:"required"`
	Mandatory   bool         `json:"mandatory"`
}

type ResourceResponse struct {
	ID          uint         `json:"id"`
	Title       string       `json:"title"`
	Description string       `json:"description"`
	URL         string       `json:"url"`
	Duration    int          `json:"duration"`
	Type        ResourceType `json:"type"`
	OrderNumber int          `json:"order_number"`
	Mandatory   bool         `json:"mandatory"`
	CreatedAt   time.Time    `json:"created_at"`
}

func (r *Resource) ToResponse() ResourceResponse {
	return ResourceResponse{
		ID:          r.ID,
		Title:       r.Title,
		Description: r.Description,
		URL:         r.URL,
		Duration:    r.Duration,
		Type:        r.Type,
		OrderNumber: r.OrderNumber,
		Mandatory:   r.Mandatory,
		CreatedAt:   r.CreatedAt,
	}
}

// ============================
// EXERCISE
// ============================

type Exercise struct {
	ID            uint         `gorm:"primaryKey" json:"id"`
	SubChapterID  uint         `gorm:"not null" json:"sub_chapter_id"`
	Title         string       `gorm:"type:varchar(255);not null" json:"title"`
	Description   string       `gorm:"type:text" json:"description"`
	Type          ExerciseType `gorm:"type:varchar(50);default:'multiple_choice'" json:"type"`
	OrderNumber   int          `gorm:"not null" json:"order_number"`
	
	// Relations
	SubChapter    SubChapter `gorm:"foreignKey:SubChapterID" json:"sub_chapter,omitempty"`
	
	CreatedAt     time.Time      `json:"created_at"`
	UpdatedAt     time.Time      `json:"updated_at"`
	DeletedAt     gorm.DeletedAt `gorm:"index" json:"-"`
}