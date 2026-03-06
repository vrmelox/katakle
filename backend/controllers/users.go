package controllers

import (
	"net/http"
	"strconv"

	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/models"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/services"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/utils"
	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
)

type UserController struct {
    userService *services.UserService
}

type AuthHandler struct {
    authService *services.UserService
}

func NewAuthHandler(userService *services.UserService) *AuthHandler {
    return &AuthHandler{authService: userService}
}

func NewUserController(userService *services.UserService) *UserController {
    return &UserController{userService: userService}
}

func (ctrl *UserController) GetAllUsers(c *gin.Context) {
    var userResponse []models.UserResponse
    page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
    limit, _ := strconv.Atoi(c.DefaultQuery("limit", "1"))

    if page < 1 {
		page = 1
	}

	if limit <= 1 || limit > 100 {
		limit = 10
	}

    users, total, err := ctrl.userService.GetAllUsers(page, limit)
    if err != nil {
        utils.ErrorResponse(c, http.StatusInternalServerError, "Server error")
        return
    }
    
    for _, user := range users {
        userResponse = append(userResponse, user.ToResponse())
    }

    utils.PaginatedResponse(c, http.StatusOK, userResponse, total, page, limit)
}

func (uc *UserController) GetUserByUud(c *gin.Context) {
    id, err := uuid.Parse(c.Param("id"))
    if err != nil {
        utils.ErrorResponse(c, http.StatusBadRequest, "ID invalide")
        return
    }

    user, err := uc.userService.GetUserByUud(id)
    if err != nil {
        utils.ErrorResponse(c, http.StatusNotFound, err.Error())
    }

    utils.SuccessResponse(c, http.StatusOK, user)
}

func (uc *UserController) CreateUser(c *gin.Context) {
    var req models.UserCreateRequest

    if err := c.ShouldBindJSON(&req); err != nil {
        utils.ValidationErrorResponse(c, err)
        return
    }

    user, err := uc.userService.CreateUser(req)
    if err != nil {
        utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
        return
    }

    utils.SuccessResponse(c, http.StatusCreated, user.ToResponse())
}

func (uc *UserController) GetProfile(c *gin.Context) {
    userID,_ := c.Get("user_id")
    userUUID := userID.(uuid.UUID)

    user, err := uc.userService.GetUserByUud(userUUID)
    if err != nil {
	    utils.ErrorResponse(c, http.StatusNotFound, "User not found")
		return
	}

	utils.SuccessResponse(c, http.StatusOK, user.ToResponse())
}

func (h *AuthHandler) Login(c *gin.Context) {
	var req models.UserLoginRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, "Invalid request")
		return
	}

	user, err := h.authService.Login(req)
	if err != nil {
		utils.ErrorResponse(c, http.StatusUnauthorized, err.Error())
		return
	}

	utils.SuccessResponse(c, http.StatusOK, user)
}