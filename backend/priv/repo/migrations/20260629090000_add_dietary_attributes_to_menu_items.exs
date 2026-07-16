defmodule Backend.Repo.Migrations.AddDietaryAttributesToMenuItems do
  use Ecto.Migration

  def change do
    alter table(:menu_items) do
      add :dietary_attributes, {:array, :string}, null: false, default: []
    end
  end
end
