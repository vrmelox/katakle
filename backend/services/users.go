package services

import (
	"errors"
	"fmt"

	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/models"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/utils"
	"github.com/google/uuid"
	"github.com/nbutton23/zxcvbn-go"
	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

type UserService struct {
	db *gorm.DB
}

func NewUserService(db *gorm.DB) *UserService {
	return &UserService{db: db}
}

func (s *UserService) GetAllUsers(page, limit int) ([]models.User, int, error) {
	var total int64
	var users []models.User
	offset := (page - 1) * limit

	// Compter le nombre total de users
	err := s.db.Model(&models.User{}).Count(&total).Error
	if err != nil {
		return nil, 0, err
	}

	err = s.db.Limit(limit).Offset(offset).Find(&users).Error
	if err != nil {
		return nil, 0, err
	}

	return users, int(total), nil
}

func (s *UserService) GetUserByUud(uuid uuid.UUID) (*models.User, error) {
	var user models.User

	err := s.db.Where("uuid = ?", uuid).First(&user).Error

	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, errors.New("User not found")
	}

	if err != nil {
		return nil, err
	}
	return &user, nil
}

func (s *UserService) GetUserByEmail(email string) (*models.User, error) {
	var user models.User

	err := s.db.Where("email = ?", email).First(&user).Error

	if errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, errors.New("User not found")
	}

	if err != nil {
		return nil, err
	}
	return &user, nil
}

func (s *UserService) CreateUser(request models.UserCreateRequest) (*models.User, error) {
	email := request.Email
	username := request.Username
	password := request.Password
	confirmPassword := request.ConfirmPassword
	userInputs := []string{email, username}
	var user models.User

	
	if request.Role != "learner" && request.Role != "instructor" {
		return nil, errors.New("Choose a true role")
	} 

	if password != confirmPassword {
		return nil, errors.New("The password and confirmPassword are not the same")
	}
	
	//Check password weakness
	strength := zxcvbn.PasswordStrength(password, userInputs)

	if strength.Score < 3 {
		return nil, errors.New("password too week. It would be brake in " + strength.CrackTimeDisplay)
	}

	verdict, err := utils.CheckEmail(s.db, email)
	if err != nil {
		return nil, err
	}
	if verdict {
		return nil, errors.New("Email already in use")
	}
	verdict, err = utils.CheckUsername(s.db, username)
	if err != nil {
		return nil, err
	}
	if verdict {
		return nil, errors.New("Username already taken")
	}
	hashedPassword, err := utils.HashPassword(password)
	if err != nil {
		return nil, err
	}
	user.FirstName = request.FirstName
	user.LastName = request.LastName
	user.Username = request.Username
	user.Email = request.Email
	user.Password = hashedPassword
	user.Role = request.Role
	user.Phone = request.Phone

	result := s.db.Create(&user)

	if result.Error != nil {
		return nil, err
	}
	return &user, nil
}

func (s *UserService) Login(request models.UserLoginRequest) (*models.UserLoginResponse, error) {
	var user models.User
	var loginresponse models.UserLoginResponse 
	loginresponse = models.UserLoginResponse {
		Token: "",
		User: models.UserResponse{
			UUID: uuid.UUID{},
			FirstName: "",
			LastName: "",
			Username: "",
			Email: "",
			Role: "",
			BirthDate: nil,
			Country: "",
			City: "",
			Phone: "",
			Formula: "",
		},
	}


	err := s.db.Where("email = ?", request.Email).First(&user).Error
	if err != nil {
		return &loginresponse, err
	}
	
	if err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(request.Password)); err != nil {
		fmt.Println(request.Password)
		fmt.Println(user.Password)
		return &loginresponse, errors.New("Invalid credentials")
	}

	token, err := utils.GenerateJWT(user.UUID, user.Email, string(user.Role))
	if err != nil {
		return &loginresponse, errors.New("Failed to generate token")
	}

	loginresponse.Token = token
	loginresponse.User = user.ToResponse()
	return &loginresponse, nil
}

