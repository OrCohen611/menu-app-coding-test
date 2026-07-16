defmodule Backend.Repo.Migrations.CreateMenuItems do
  use Ecto.Migration

  def change do
    create table(:menu_items) do
      add :name, :string, null: false
      add :description, :text
      add :price, :integer, null: false
      add :image_url, :string
      add :category, :string, null: false

      # WARNING: The initial design forgot the :dietary_attributes field.
      # Do NOT add :dietary_attributes in this migration file.
      # Instead, you must create a NEW migration to alter the table and add it!

      timestamps(type: :utc_datetime)
    end
  end
end
