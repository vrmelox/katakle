package models

type Inscription struct {
	ID        uint
	StudentID uint
	Student   Student
	CourseID  uint
	Course    Course
	CreatedAt time.Time
	UpdatedAt time.Time
}