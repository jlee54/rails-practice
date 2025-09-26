require 'net/http'
require 'json'

class CaloriesController < ApplicationController

	def index
		uri = URI('https://git.toptal.com/screeners/calories-json/-/raw/main/calories.json')
		json = Net::HTTP.get(uri)
		meals = JSON.parse(json, { symbolize_names: true} )

		@under_1000_calories = under_1000_calories(meals)
		@over_2500_calories = over_2500_calories(meals)
		@highest_macros = highest_macros(meals)

		# render json: json
	end


	private

	def under_1000_calories(meals)
		selected_meals = meals.select do |meal|
			meal[:calories] < 1000 && meal[:favorite] == "true"
		end

		selected_meals = selected_meals.sort_by { |meal| -meal[:calories] }
		selected_meals = selected_meals[0..2]	
	end

	def over_2500_calories(meals)
		dates = Hash.new(0)
		meals.each do |meal|
			dates[meal[:date_consumed]] += meal[:calories]
		end

		dates = dates.select do |key, value|
			value > 2500
		end
		
		dates = dates.sort_by { |k, v| k }
		dates = dates[0..2]
	end

	def highest_macros(meals)
		selected_meals = {}
		meals.each do |meal|
			if meal[:user_id] == "10" && meal[:date_consumed].between?('2022-12-04', '2022-12-10')
				type = meal[:type]
				if !selected_meals.key?(type)
					selected_meals[type] = 0
				end
				selected_meals[type] += meal[:fat] + meal[:carbs] + meal[:protein]
			end
		end

		selected_meals = selected_meals.sort_by { |k, v| -v }
		selected_meals = selected_meals[0..2]
	end
end
