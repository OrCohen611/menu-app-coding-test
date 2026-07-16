defmodule BackendWeb.MenuItemJSON do
  alias Backend.Menu.MenuItem

  @doc """
  Renders a list of menu_items.
  """
  def index(%{menu_items: menu_items}) do
    %{data: for(menu_item <- menu_items, do: data(menu_item))}
  end

  @doc """
  Renders a single menu_item.
  """
  def show(%{menu_item: menu_item}) do
    %{data: data(menu_item)}
  end

  defp data(%MenuItem{} = menu_item) do
    %{
      id: menu_item.id,
      name: menu_item.name,
      description: menu_item.description,
      price: menu_item.price,
      image_url: menu_item.image_url,
      category: menu_item.category,
      dietary_attributes: menu_item.dietary_attributes
    }
  end
end
