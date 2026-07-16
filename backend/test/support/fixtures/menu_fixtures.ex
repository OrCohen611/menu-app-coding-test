defmodule Backend.MenuFixtures do
  @moduledoc """
  This module defines test helpers for creating
  entities via the `Backend.Menu` context.
  """

  @doc """
  Generate a menu_item.
  """
  def menu_item_fixture(attrs \\ %{}) do
    {:ok, menu_item} =
      attrs
      |> Enum.into(%{
        category: "Mains",
        description: "some description",
        dietary_attributes: ["option1", "option2"],
        image_url: "some image_url",
        name: "some name",
        price: 42
      })
      |> Backend.Menu.create_menu_item()

    menu_item
  end
end
