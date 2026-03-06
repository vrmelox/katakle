package utils

import "golang.org/x/crypto/bcrypt"

func HashPassword(password string) (string, error) {
	HashPassword, err := bcrypt.GenerateFromPassword([]byte(password), 12)
	return string(HashPassword), err
}