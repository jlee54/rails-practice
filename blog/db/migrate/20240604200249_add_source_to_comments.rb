class AddSourceToComments < ActiveRecord::Migration[7.1]
  def change
    execute <<-SQL
      ALTER TABLE comments ADD COLUMN source VARCHAR(255);
    SQL
  end
end
