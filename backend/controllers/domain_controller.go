package controllers

import (
	"net/http"
	"strconv"

	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/services"
	"github.com/EpitechPGE3-2025/G-EIP-600-COT-6-1-eip-21/utils"
	"github.com/gin-gonic/gin"
)

type DomainController struct {
	domainService *services.DomainService
}

func NewDomainController(domainService *services.DomainService) *DomainController {
	return &DomainController{domainService: domainService}
}

// GET /api/v1/domains - Public
func (ctrl *DomainController) GetAllDomains(c *gin.Context) {
	domains, err := ctrl.domainService.GetAllDomains()
	if err != nil {
		utils.ErrorResponse(c, http.StatusInternalServerError, "Error fetching domains")
		return
	}

	var response []map[string]interface{}
	for _, domain := range domains {
		response = append(response, map[string]interface{}{
			"id":   domain.ID,
			"name": domain.Name,
		})
	}

	utils.SuccessResponse(c, http.StatusOK, response)
}

// POST /api/v1/domains - Admin only
func (ctrl *DomainController) CreateDomain(c *gin.Context) {
	var req struct {
		Name string `json:"name" binding:"required"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		utils.ValidationErrorResponse(c, err)
		return
	}

	domain, err := ctrl.domainService.CreateDomain(req.Name)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	utils.SuccessResponse(c, http.StatusCreated, domain.ToResponse())
}

// DELETE /api/v1/domains/:id - Admin only
func (ctrl *DomainController) DeleteDomain(c *gin.Context) {
	id, err := strconv.ParseUint(c.Param("id"), 10, 32)
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, "Invalid domain ID")
		return
	}

	err = ctrl.domainService.DeleteDomain(uint(id))
	if err != nil {
		utils.ErrorResponse(c, http.StatusBadRequest, err.Error())
		return
	}

	utils.MessageResponse(c, http.StatusOK, "Domain deleted successfully")
}
