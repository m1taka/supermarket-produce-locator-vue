import type { Produce, PaginatedResponse, SearchFilters } from '~/types'

export const useProduceApi = () => {
  const config = useRuntimeConfig()
  const apiBaseUrl = config.public.apiBaseUrl

  const fetchProduce = async (filters?: SearchFilters): Promise<PaginatedResponse<Produce>> => {
    try {
      const params = new URLSearchParams()
      
      if (filters?.category) params.append('category', filters.category)
      if (filters?.aisle) params.append('aisle', filters.aisle)
      if (filters?.inStock) params.append('inStock', 'true')
      if (filters?.organic) params.append('organic', 'true')
      if (filters?.local) params.append('local', 'true')

      const response = await $fetch<PaginatedResponse<Produce>>(
        `${apiBaseUrl}/produce?${params}`,
        {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        }
      )

      return response
    } catch (error) {
      console.error('Failed to fetch produce:', error)
      throw error
    }
  }

  const searchProduce = async (query: string, filters?: SearchFilters): Promise<PaginatedResponse<Produce>> => {
    try {
      const params = new URLSearchParams()
      if (query) params.append('search', query)
      if (filters?.category) params.append('category', filters.category)
      if (filters?.aisle) params.append('aisle', filters.aisle)
      if (filters?.inStock) params.append('inStock', 'true')
      if (filters?.organic) params.append('organic', 'true')
      if (filters?.local) params.append('local', 'true')

      const response = await $fetch<PaginatedResponse<Produce>>(
        `${apiBaseUrl}/produce?${params}`,
        {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        }
      )

      return response
    } catch (error) {
      console.error('Failed to search produce:', error)
      throw error
    }
  }

  const fetchCategories = async (): Promise<{ categories: string[], aisles: string[] }> => {
    try {
      const response = await $fetch<{ categories: string[], aisles: string[] }>(
        `${apiBaseUrl}/produce/categories`,
        {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        }
      )

      return response
    } catch (error) {
      console.error('Failed to fetch categories:', error)
      throw error
    }
  }

  const fetchProduceById = async (id: string): Promise<Produce> => {
    try {
      const response = await $fetch<Produce>(
        `${apiBaseUrl}/produce/${id}`,
        {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' }
        }
      )

      return response
    } catch (error) {
      console.error('Failed to fetch produce by ID:', error)
      throw error
    }
  }

  return {
    fetchProduce,
    searchProduce,
    fetchCategories,
    fetchProduceById
  }
}
