package main

import (
	"fmt"
	"log"

	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/config"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/controllers"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/models"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/routes"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/services"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	err := godotenv.Load()
	if err != nil {
		log.Fatal("Error loading .env file")
	}

	db, err := config.ConnectDB()
	if err != nil {
		log.Fatal("Erreur de connexion à la base de données:", err)
	}

	// Migrations
	err = db.AutoMigrate(
		&models.User{},
		&models.Domain{},
		&models.Course{},
		&models.Chapter{},
		&models.SubChapter{},
		&models.Resource{},
		&models.Exercise{},
	)
	if err != nil {
		log.Fatal("Erreur de migration:", err)
	}

	sqlDB, _ := db.DB()
	defer sqlDB.Close()

	// Services
	userService := services.NewUserService(db)
	courseService := services.NewCourseService(db)
	domainService := services.NewDomainService(db)

	// Controllers
	userController := controllers.NewUserController(userService)
	authHandler := controllers.NewAuthHandler(userService)
	courseController := controllers.NewCourseController(courseService)
	domainController := controllers.NewDomainController(domainService)

	r := gin.Default()

	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	fmt.Println("Passéé")

	routes.SetupUserRoutes(r, userController, authHandler)
	routes.SetupCourseRoutes(r, courseController)
	routes.SetupDomainRoutes(r, domainController)

	log.Println("Serveur démarré sur :8080")
	r.Run(":8080")
}