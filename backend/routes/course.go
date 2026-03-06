package routes

import (
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/controllers"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/middlewares"
	"github.com/gin-gonic/gin"
)

func SetupCourseRoutes(r *gin.Engine, courseController *controllers.CourseController) {
	public := r.Group("/api/v1")
	{
		public.GET("/courses", courseController.GetAllCourses)
		public.GET("/courses/:uuid", courseController.GetCourseByUUID)
	}

	protected := r.Group("/api/v1")
	protected.Use(middlewares.AuthRequired())
	{
		// Courses
		protected.POST("/courses", courseController.CreateCourse)
		protected.PUT("/courses/:uuid", courseController.UpdateCourse)
		protected.DELETE("/courses/:uuid", courseController.DeleteCourse)

		// Chapters
		protected.GET("/courses/:uuid/chapters", courseController.GetChaptersByCourse)
		protected.POST("/courses/:uuid/chapters", courseController.CreateChapter)
		protected.PUT("/chapters/:uuid", courseController.UpdateChapter)
		protected.DELETE("/chapters/:uuid", courseController.DeleteChapter)

		// Sub-chapters
		protected.POST("/chapters/:chapter_uuid/sub-chapters", courseController.CreateSubChapter)
		protected.DELETE("/sub-chapters/:uuid", courseController.DeleteSubChapter)

		// Resources
		protected.POST("/sub-chapters/:sub_chapter_uuid/resources", courseController.CreateResource)
		protected.DELETE("/resources/:id", courseController.DeleteResource)
	}
}