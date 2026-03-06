package models

import (
	"time"
	"gorm.io/gorm"
)

type Domain struct {
	ID        uint           `gorm:"primaryKey" json:"id"`
	Name      string         `gorm:"type:varchar(255);not null" json:"name"`
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
	DeletedAt gorm.DeletedAt `gorm:"index" json:"-"`
}

type DomainResponse struct {
	ID   uint   `json:"id"`
	Name string `json:"name"`
}

func (d *Domain) ToResponse() DomainResponse {
	return DomainResponse{
		ID:   d.ID,
		Name: d.Name,
	}
}
