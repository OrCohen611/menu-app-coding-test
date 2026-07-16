defmodule Backend.MenuTest do
  use Backend.DataCase

  alias Backend.Menu
  import Backend.MenuFixtures

  describe "menu_items" do
    alias Backend.Menu.MenuItem

    @invalid_attrs %{name: nil, description: nil, category: nil, price: nil, image_url: nil, dietary_attributes: nil}

    test "list_menu_items/0 returns all menu_items" do
      menu_item = menu_item_fixture()
      assert Menu.list_menu_items() == [menu_item]
    end

    test "get_menu_item!/1 returns the menu_item with given id" do
      menu_item = menu_item_fixture()
      assert Menu.get_menu_item!(menu_item.id) == menu_item
    end

    test "create_menu_item/1 with valid data creates a menu_item" do
      valid_attrs = %{name: "some name", description: "some description", category: "Mains", price: 42, image_url: "some image_url", dietary_attributes: ["option1", "option2"]}

      assert {:ok, %MenuItem{} = menu_item} = Menu.create_menu_item(valid_attrs)
      assert menu_item.name == "some name"
      assert menu_item.description == "some description"
      assert menu_item.category == "Mains"
      assert menu_item.price == 42
      assert menu_item.image_url == "some image_url"
      assert menu_item.dietary_attributes == ["option1", "option2"]
    end

    test "create_menu_item/1 with invalid data returns error changeset" do
      assert {:error, %Ecto.Changeset{}} = Menu.create_menu_item(@invalid_attrs)
    end

    test "update_menu_item/2 with valid data updates the menu_item" do
      menu_item = menu_item_fixture()
      update_attrs = %{name: "some updated name", description: "some updated description", category: "Desserts", price: 43, image_url: "some updated image_url", dietary_attributes: ["option1"]}

      assert {:ok, %MenuItem{} = menu_item} = Menu.update_menu_item(menu_item, update_attrs)
      assert menu_item.name == "some updated name"
      assert menu_item.description == "some updated description"
      assert menu_item.category == "Desserts"
      assert menu_item.price == 43
      assert menu_item.image_url == "some updated image_url"
      assert menu_item.dietary_attributes == ["option1"]
    end

    test "update_menu_item/2 with invalid data returns error changeset" do
      menu_item = menu_item_fixture()
      assert {:error, %Ecto.Changeset{}} = Menu.update_menu_item(menu_item, @invalid_attrs)
      assert menu_item == Menu.get_menu_item!(menu_item.id)
    end

    test "delete_menu_item/1 deletes the menu_item" do
      menu_item = menu_item_fixture()
      assert {:ok, %MenuItem{}} = Menu.delete_menu_item(menu_item)
      assert_raise Ecto.NoResultsError, fn -> Menu.get_menu_item!(menu_item.id) end
    end

    test "change_menu_item/1 returns a menu_item changeset" do
      menu_item = menu_item_fixture()
      assert %Ecto.Changeset{} = Menu.change_menu_item(menu_item)
    end
  end
end
