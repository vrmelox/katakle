package controllers

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/models"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/services"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/utils"
	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
)

type CourseController struct {
	courseService *services.CourseService
}

func NewCourseController(courseService *services.CourseService) *CourseController {
	return &CourseController{courseService: courseService}
}

// Helper pour récupérer l'instructorID
func (ctrl *CourseController) getInstructorID(c *gin.Context) (uint, error) {
	userUUID, exists := c.Get("user_id")
	if !exists {
		return 0, fmt.Errorf("user not authenticated")
	}

	parsedUUID, ok := userUUID.(uuid.UUID)
	if !ok {
		return 0, fmt.Errorf("invalid UUID format")
	}

	instructorID, err := ctrl.courseService.GetUserIDFromUUID(parsedUUID)
	if err != nil {
		return 0, err
	}

	return instructorID, nil
}

// GET /api/v1/courses
func (ctrl *CourseController) GetAllCourses(c *gin.Context) {
	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "10"))

	if page < 1 {
		page = 1
	}
	if limit < 1 || limit > 100 {
		limit = 10
	}

	var instructorID *uint
	var published *bool

	if id := c.Query("instructor_id"); id != "" {
		idUint, _ := strconv.ParseUint(id, 10, 32)
		id32 := uint(idUint)
		instructorID = &id32
	}

	if pub := c.Query("published"); pub != "" {
		pubBool := pub == "true"
		published = &pubBool
	}

	courses, total, err := ctrl.courseService.GetAllCourses(page, limit, instructorID, published)
	if err != nil {
		utils.ErrorResponse(c, http.StatusInternalServerError, "Error fetching courses")
		return
	}
	
	var coursesResponse []models.CourseResponse
	for _, course := range courses {
		coursesResponse = append(coursesResponse, course.ToResponse())
	}

	utils.PaginatedResponse(c, http.StatusOK, coursesResponse, page, limit, total)
}

// GET /api/v1/courses/:uuid
func (ctrl *CourseController) GetCourseByUUID(c *gin.Context) {
	uuid := c.Param("uuid")

	course, err := ctrl.courseService.GetCourseByUUID(uuid)
	if err != nil {
		utils.ErrorResponse(c, http.StatusNotFound, err.Error())
		return
	}

	utils.SuccessResponse(c, http.StatusOK, course.ToResponse())
}

// POST /api/v1/courses
func (ctrl *CourseController) CreateCourse(c *gin.Context) {
	var req models.CourseCreateRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		utils.ValidationErrorResponse(c, err)
		return
	}

	instructorID, err := ctrl.getInstructorID(c)
	if err != nil {
		utils.ErrorResponse(c, http.StatusUnauthorized, err.Error())
		return
	}

	course, err := ctrl.courseService.CreateCourse(instructorID, req)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	utils.SuccessResponse(c, http.StatusCreated, course.ToResponse())
}

// PUT /api/v1/courses/:uuid
func (ctrl *CourseController) UpdateCourse(c *gin.Context) {
	uuid := c.Param("uuid")

	instructorID, err := ctrl.getInstructorID(c)
	if err != nil {
		utils.ErrorResponse(c, http.StatusUnauthorized, err.Error())
		return
	}

	var req models.CourseUpdateRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.ValidationErrorResponse(c, err)
		return
	}

	course, err := ctrl.courseService.UpdateCourse(uuid, instructorID, req)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	utils.SuccessResponse(c, http.StatusOK, course.ToResponse())
}

// DELETE /api/v1/courses/:uuid
func (ctrl *CourseController) DeleteCourse(c *gin.Context) {
	uuid := c.Param("uuid")

	instructorID, err := ctrl.getInstructorID(c)
	if err != nil {
		utils.ErrorResponse(c, http.StatusUnauthorized, err.Error())
		return
	}

	err = ctrl.courseService.DeleteCourse(uuid, instructorID)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	utils.MessageResponse(c, http.StatusOK, "Course deleted successfully")
}

// GET /api/v1/courses/:uuid/chapters
func (ctrl *CourseController) GetChaptersByCourse(c *gin.Context) {
	courseUUID := c.Param("uuid")

	chapters, err := ctrl.courseService.GetChaptersByCourse(courseUUID)
	if err != nil {
		utils.ErrorResponse(c, http.StatusNotFound, err.Error())
		return
	}

	var chaptersResponse []models.ChapterResponse
	for _, chapter := range chapters {
		chaptersResponse = append(chaptersResponse, chapter.ToResponse())
	}

	utils.SuccessResponse(c, http.StatusOK, chaptersResponse)
}

// POST /api/v1/courses/:uuid/chapters
func (ctrl *CourseController) CreateChapter(c *gin.Context) {
	courseUUID := c.Param("uuid")

	instructorID, err := ctrl.getInstructorID(c)
	if err != nil {
		utils.ErrorResponse(c, http.StatusUnauthorized, err.Error())
		return
	}

	var req models.ChapterCreateRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.ValidationErrorResponse(c, err)
		return
	}

	chapter, err := ctrl.courseService.CreateChapter(courseUUID, instructorID, req)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	utils.SuccessResponse(c, http.StatusCreated, chapter.ToResponse())
}

// PUT /api/v1/chapters/:uuid
func (ctrl *CourseController) UpdateChapter(c *gin.Context) {
	uuid := c.Param("uuid")

	instructorID, err := ctrl.getInstructorID(c)
	if err != nil {
		utils.ErrorResponse(c, http.StatusUnauthorized, err.Error())
		return
	}

	var req models.ChapterUpdateRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.ValidationErrorResponse(c, err)
		return
	}

	chapter, err := ctrl.courseService.UpdateChapter(uuid, instructorID, req)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	utils.SuccessResponse(c, http.StatusOK, chapter.ToResponse())
}

// DELETE /api/v1/chapters/:uuid
func (ctrl *CourseController) DeleteChapter(c *gin.Context) {
	uuid := c.Param("uuid")

	instructorID, err := ctrl.getInstructorID(c)
	if err != nil {
		utils.ErrorResponse(c, http.StatusUnauthorized, err.Error())
		return
	}

	err = ctrl.courseService.DeleteChapter(uuid, instructorID)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	utils.MessageResponse(c, http.StatusOK, "Chapter deleted successfully")
}

// POST /api/v1/chapters/:uuid/sub-chapters
func (ctrl *CourseController) CreateSubChapter(c *gin.Context) {
	chapterUUID := c.Param("uuid")

	instructorID, err := ctrl.getInstructorID(c)
	if err != nil {
		utils.ErrorResponse(c, http.StatusUnauthorized, err.Error())
		return
	}

	var req models.SubChapterCreateRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.ValidationErrorResponse(c, err)
		return
	}

	subChapter, err := ctrl.courseService.CreateSubChapter(chapterUUID, instructorID, req)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	utils.SuccessResponse(c, http.StatusCreated, subChapter.ToResponse())
}

// DELETE /api/v1/sub-chapters/:uuid
func (ctrl *CourseController) DeleteSubChapter(c *gin.Context) {
	uuid := c.Param("uuid")

	instructorID, err := ctrl.getInstructorID(c)
	if err != nil {
		utils.ErrorResponse(c, http.StatusUnauthorized, err.Error())
		return
	}

	err = ctrl.courseService.DeleteSubChapter(uuid, instructorID)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	utils.MessageResponse(c, http.StatusOK, "Sub-chapter deleted successfully")
}

// POST /api/v1/sub-chapters/:uuid/resources
func (ctrl *CourseController) CreateResource(c *gin.Context) {
	subChapterUUID := c.Param("uuid")

	instructorID, err := ctrl.getInstructorID(c)
	if err != nil {
		utils.ErrorResponse(c, http.StatusUnauthorized, err.Error())
		return
	}

	var req models.ResourceCreateRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		utils.ValidationErrorResponse(c, err)
		return
	}

	resource, err := ctrl.courseService.CreateResource(subChapterUUID, instructorID, req)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	utils.SuccessResponse(c, http.StatusCreated, resource.ToResponse())
}

// DELETE /api/v1/resources/:id
func (ctrl *CourseController) DeleteResource(c *gin.Context) {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, "Invalid resource ID")
		return
	}

	instructorID, err := ctrl.getInstructorID(c)
	if err != nil {
		utils.ErrorResponse(c, http.StatusUnauthorized, err.Error())
		return
	}

	err = ctrl.courseService.DeleteResource(uint(id), instructorID)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	utils.MessageResponse(c, http.StatusOK, "Resource deleted successfully")
}