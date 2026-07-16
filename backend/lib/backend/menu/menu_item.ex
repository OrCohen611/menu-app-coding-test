defmodule Backend.Menu.MenuItem do
  use Ecto.Schema
  import Ecto.Changeset

  @permitted_categories ["Appetizers", "Mains", "Desserts", "Drinks"]

  schema "menu_items" do
    field :name, :string
    field :description, :string
    field :price, :integer
    field :image_url, :string
    field :category, :string
    field :dietary_attributes, {:array, :string}, default: []

    timestamps(type: :utc_datetime)
  end

  @doc false
  def changeset(menu_item, attrs) do
    menu_item
    |> cast(attrs, [:name, :description, :price, :image_url, :category, :dietary_attributes])
    |> validate_required([:name, :description, :price, :image_url, :category])
    |> validate_number(:price, greater_than: 0)
    |> validate_inclusion(:category, @permitted_categories)
  end
end
