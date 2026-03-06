package routes

import (

	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/controllers"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/middlewares"
	"github.com/gin-gonic/gin"
)

func SetupUserRoutes(r *gin.Engine, userController *controllers.UserController, authHandler *controllers.AuthHandler) {
	public := r.Group("/api/v1")
	{
		public.POST("/auth/register", userController.CreateUser)
		public.POST("/auth/login", authHandler.Login)
	}
	protected := r.Group("/api/v1")
	protected.Use(middlewares.AuthRequired())
	{
		protected.GET("/profile", userController.GetProfile)

		protected.GET("/users", userController.GetAllUsers)
		protected.GET("/users/:id", userController.GetUserByUud)
		
		// protected.PUT("/users/:id", userController.UpdateUser)
		
		// protected.DELETE("/users/:id", middlewares.RoleRequired("admin"), userController.DeleteUser)
	}
}

