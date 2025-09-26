class CreateArticles < ActiveRecord::Migration[7.1]
  def change
    execute <<-SQL
      CREATE TABLE `articles` (
      `id` INT NOT NULL AUTO_INCREMENT,
      `title` VARCHAR(100) NULL,
      `body` VARCHAR(8000) NULL,
      `created_at` DATETIME NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (`id`));
    SQL
  end
end
