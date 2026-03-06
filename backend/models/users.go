package models

import (
	"time"
	"github.com/google/uuid"
)

type UserRole string
const (
    RoleLearner    UserRole = "learner"
    RoleInstructor UserRole = "instructor"
    RoleAdmin      UserRole = "admin"
)

type SubscriptionPlanType string

const (
    PlanFree    SubscriptionPlanType = "free"
    PlanBasic   SubscriptionPlanType = "basic"
    PlanPremium SubscriptionPlanType = "premium"
    PlanSchool  SubscriptionPlanType = "school"
)

type User struct {
    ID int `gorm:"primarykey" json:"-"`
    UUID uuid.UUID `gorm:"type:uuid;default:gen_random_uuid();unique" json:"id"`
    FirstName string `gorm:"not null;size:255" json:"first_name"`
    LastName string `gorm:"not null;size:255" json:"last_name"`
    Username string `gorm:"not null;size:255;unique" json:"username"`
    Email string `gorm:"not null;size:255;unique" json:"email"`
    Password string `gorm:"not null;size:255" json:"password"`
    Role UserRole `gorm:"not null;size:255;default:student" json:"role"`
    Country string `gorm:";size:255" json:"country"`
    City string `gorm:";size:255" json:"city"`
    Phone string `gorm:";size:255" json:"phone"`
    Formula SubscriptionPlanType `gorm:"not null;default:free" json:"formula"`
    CreatedAt time.Time `gorm:"not null;autoCreateTime" json:"created_at"`
    UpdatedAt time.Time `gorm:"not null;autoUpdateTime" json:"updated_at"`
    BirthDate *time.Time `json:"birth_date"` // pointeur car nullable
}


type UserCreateRequest struct {
    FirstName string `json:"first_name" binding:"required"`
    LastName string `json:"last_name" binding:"required"`
    Username string `json:"username" binding:"required"`
    Email string `json:"email" binding:"required"`
    Password string `json:"password" binding:"required"`
    ConfirmPassword string `json:"confirmpassword" binding:"required"`
    Role UserRole `json:"role" binding:"required"`
    Phone string `json:"phone"`
}

type UserUpdateRequest struct {
    FirstName string `json:"first_name"`
    LastName string `json:"last_name"`
    BirthDate *time.Time `json:"birth_date"`
    Country string `json:"country"`
    City string `json:"city"`
    Phone string `json:"phone"`
}

type UserResponse struct {
    UUID uuid.UUID `json:"id"`
    FirstName string `json:"first_name"`
    LastName string `json:"last_name"`
    Username string `json:"username"`
    Email string `json:"email"`
    Role UserRole `json:"role"`
    BirthDate *time.Time `json:"birth_date"`
    Country string `json:"country"`
    City string `json:"city"`
    Phone string `json:"phone"`
    Formula SubscriptionPlanType `json:"formula"`
}

type UserLoginRequest struct {
    Email string `json:"email" binding:"required"`
    Password string `json:"password" binding:"required"`
}

type UserLoginResponse struct {
    Token string `json:"token"`
    User UserResponse `json:"user"`
}

func (u *User) ToResponse() UserResponse {
	return UserResponse{
		UUID:         u.UUID,
		FirstName:    u.FirstName,
        Username:     u.Username,
		LastName:     u.LastName,
		Email:        u.Email,
		Role:         u.Role,
		BirthDate:    u.BirthDate,
		Country:      u.Country,
		City:         u.City,
		Phone:        u.Phone,
		Formula:      u.Formula,
	}
}