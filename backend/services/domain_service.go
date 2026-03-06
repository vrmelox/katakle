package services

import (
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/models"
	"gorm.io/gorm"
)

type DomainService struct {
	db *gorm.DB
}

func NewDomainService(db *gorm.DB) *DomainService {
	return &DomainService{db: db}
}

func (s *DomainService) GetAllDomains() ([]models.Domain, error) {
	var domains []models.Domain
	err := s.db.Find(&domains).Error
	return domains, err
}

func (s *DomainService) CreateDomain(name string) (*models.Domain, error) {
	domain := &models.Domain{Name: name}
	err := s.db.Create(domain).Error
	return domain, err
}

func (s *DomainService) DeleteDomain(id uint) error {
	return s.db.Delete(&models.Domain{}, id).Error
}
