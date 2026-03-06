package utils

import (
	"errors"

	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/models"
	"gorm.io/gorm"
)

func CheckEmail(s *gorm.DB, email string) (bool, error) {
	var user models.User
	err := s.Where("email = ?", email).First(&user).Error

	if errors.Is(err, gorm.ErrRecordNotFound) {
		return false, nil
	}

	if err != nil {
		return false, err
	}

	return true, nil
}

func CheckUsername(s *gorm.DB, username string) (bool, error) {
	var user models.User
	err := s.Where("username = ?", username).First(&user).Error

	if errors.Is(err, gorm.ErrRecordNotFound) {
		return false, nil
	}

	if err != nil {
		return false, err
	}

	return true, nil
}