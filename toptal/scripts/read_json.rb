require 'net/http'
# Net::HTTP.get('example.com', '/index.html') # => String
uri = URI('https://git.toptal.com/screeners/calories-json/-/raw/main/calories.json')
json = Net::HTTP.get(uri) # => String

pp json