package routes

import (
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/controllers"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/middlewares"
	"github.com/gin-gonic/gin"
)

func SetupDomainRoutes(r *gin.Engine, domainController *controllers.DomainController) {
	public := r.Group("/api/v1")
	{
		// Public - Instructors can see the list
		public.GET("/domains", domainController.GetAllDomains)
	}

	admin := r.Group("/api/v1")
	admin.Use(middlewares.AuthRequired())
	admin.Use(middlewares.RoleRequired("admin"))
	{
		// Admin only - Manage domains
		admin.POST("/domains", domainController.CreateDomain)
		admin.DELETE("/domains/:id", domainController.DeleteDomain)
	}
}
