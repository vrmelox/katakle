package utils

import "github.com/gin-gonic/gin"

// SuccessResponse renvoie une réponse de succès
func SuccessResponse(c *gin.Context, status int, data interface{}) {
	c.JSON(status, gin.H{
		"success": true,
		"data":    data,
	})
}

// ErrorResponse renvoie une réponse d'erreur
func ErrorResponse(c *gin.Context, status int, message string) {
	c.JSON(status, gin.H{
		"success": false,
		"error":   message,
	})
}

// MessageResponse renvoie un simple message
func MessageResponse(c *gin.Context, status int, message string) {
	c.JSON(status, gin.H{
		"success": true,
		"message": message,
	})
}

// ValidationErrorResponse gère les erreurs de validation
func ValidationErrorResponse(c *gin.Context, err error) {
	c.JSON(400, gin.H{
		"success": false,
		"error":   "Erreur de validation",
		"details": err.Error(),
	})
}

// PaginatedResponse renvoie une réponse paginée
func PaginatedResponse(c *gin.Context, status int, data interface{}, page, limit, total int) {
	totalPages := (total + limit - 1) / limit

	c.JSON(status, gin.H{
		"success": true,
		"data":    data,
		"pagination": gin.H{
			"page":        page,
			"limit":       limit,
			"total":       total,
			"total_pages": totalPages,
		},
	})
}