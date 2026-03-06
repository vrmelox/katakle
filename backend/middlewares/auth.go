package middlewares

import (
	"net/http"
	"strings"

	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/utils"
	"github.com/gin-gonic/gin"
)

func AuthRequired() gin.HandlerFunc {
    return func(c *gin.Context) {
        authHeader := c.GetHeader("Authorization")
        if authHeader == "" {
            c.JSON(http.StatusUnauthorized, gin.H{"error": "token required"})
            c.Abort()
            return
        }

        parts := strings.Split(authHeader, " ")
        if len(parts) != 2 || parts[0] != "Bearer" {
            c.JSON(http.StatusUnauthorized, gin.H {
                "success": false,
                "error": "Invalid token format",
            })
            c.Abort()
            return
        }

        token := parts[1]
        claims, err := utils.ValidateJWT(token)
        if err != nil {
            c.JSON(http.StatusUnauthorized, gin.H {
                "success": false,
                "error": "Invalid or expired token",
            })
            c.Abort()
            return
        }
        c.Set("user_id", claims.UserID)
        c.Set("email", claims.Email)
        c.Set("role", claims.Role)

        c.Next()
    }
}

func RoleRequired(requiredRole string) gin.HandlerFunc {
    return func(c *gin.Context) {
        role, exists := c.Get("role")
        if !exists {
            c.JSON(http.StatusForbidden, gin.H{
                "success": false,
                "error": "Role not found",
            })
            c.Abort()
            return
        }

        if role != requiredRole && role != "admin" {
            c.JSON(http.StatusForbidden, gin.H {
                "success": false,
                "error": "Permission denied",
            })
            c.Abort()
            return
        }
        c.Next()
    }
}