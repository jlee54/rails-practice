class CreatePostsTable < ActiveRecord::Migration[7.1]
  def change
    execute <<-SQL
    CREATE TABLE Posts (
      `id` INT NOT NULL AUTO_INCREMENT,
      `title` VARCHAR(45) NULL,
      `body` VARCHAR(8000) NULL,
      PRIMARY KEY (`id`));
    SQL
  end
end
