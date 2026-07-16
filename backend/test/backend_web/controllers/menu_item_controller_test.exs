defmodule BackendWeb.MenuItemControllerTest do
  use BackendWeb.ConnCase

  import Backend.MenuFixtures
  alias Backend.Menu.MenuItem

  @create_attrs %{
    name: "some name",
    description: "some description",
    category: "Mains",
    price: 42,
    image_url: "some image_url",
    dietary_attributes: ["option1", "option2"]
  }
  @update_attrs %{
    name: "some updated name",
    description: "some updated description",
    category: "Desserts",
    price: 43,
    image_url: "some updated image_url",
    dietary_attributes: ["option1"]
  }
  @invalid_attrs %{name: nil, description: nil, category: nil, price: nil, image_url: nil, dietary_attributes: nil}

  setup %{conn: conn} do
    conn =
      conn
      |> put_req_header("accept", "application/json")
      |> put_req_header("x-owner-token", "owner-secret-token")
    {:ok, conn: conn}
  end

  describe "index" do
    test "lists all menu_items", %{conn: conn} do
      conn = get(conn, ~p"/api/menu_items")
      assert json_response(conn, 200)["data"] == []
    end
  end

  describe "create menu_item" do
    test "renders menu_item when data is valid", %{conn: conn} do
      conn = post(conn, ~p"/api/menu_items", menu_item: @create_attrs)
      assert %{"id" => id} = json_response(conn, 201)["data"]

      conn = get(conn, ~p"/api/menu_items/#{id}")

      assert %{
               "id" => ^id,
               "category" => "Mains",
               "description" => "some description",
               "dietary_attributes" => ["option1", "option2"],
               "image_url" => "some image_url",
               "name" => "some name",
               "price" => 42
             } = json_response(conn, 200)["data"]
    end

    test "renders errors when data is invalid", %{conn: conn} do
      conn = post(conn, ~p"/api/menu_items", menu_item: @invalid_attrs)
      assert json_response(conn, 422)["errors"] != %{}
    end
  end

  describe "update menu_item" do
    setup [:create_menu_item]

    test "renders menu_item when data is valid", %{conn: conn, menu_item: %MenuItem{id: id} = menu_item} do
      conn = put(conn, ~p"/api/menu_items/#{menu_item}", menu_item: @update_attrs)
      assert %{"id" => ^id} = json_response(conn, 200)["data"]

      conn = get(conn, ~p"/api/menu_items/#{id}")

      assert %{
               "id" => ^id,
               "category" => "Desserts",
               "description" => "some updated description",
               "dietary_attributes" => ["option1"],
               "image_url" => "some updated image_url",
               "name" => "some updated name",
               "price" => 43
             } = json_response(conn, 200)["data"]
    end

    test "renders errors when data is invalid", %{conn: conn, menu_item: menu_item} do
      conn = put(conn, ~p"/api/menu_items/#{menu_item}", menu_item: @invalid_attrs)
      assert json_response(conn, 422)["errors"] != %{}
    end
  end

  describe "delete menu_item" do
    setup [:create_menu_item]

    test "deletes chosen menu_item", %{conn: conn, menu_item: menu_item} do
      conn = delete(conn, ~p"/api/menu_items/#{menu_item}")
      assert response(conn, 204)

      assert_error_sent 404, fn ->
        get(conn, ~p"/api/menu_items/#{menu_item}")
      end
    end
  end

  describe "unauthorized write requests" do
    test "rejects POST requests without token", %{conn: conn} do
      conn = delete_req_header(conn, "x-owner-token")
      conn = post(conn, ~p"/api/menu_items", menu_item: @create_attrs)
      assert json_response(conn, 401)["error"] =~ "Unauthorized"
    end

    test "rejects PUT requests without token", %{conn: conn} do
      menu_item = menu_item_fixture()
      conn = delete_req_header(conn, "x-owner-token")
      conn = put(conn, ~p"/api/menu_items/#{menu_item}", menu_item: @update_attrs)
      assert json_response(conn, 401)["error"] =~ "Unauthorized"
    end

    test "rejects DELETE requests without token", %{conn: conn} do
      menu_item = menu_item_fixture()
      conn = delete_req_header(conn, "x-owner-token")
      conn = delete(conn, ~p"/api/menu_items/#{menu_item}")
      assert json_response(conn, 401)["error"] =~ "Unauthorized"
    end
  end

  defp create_menu_item(_) do
    menu_item = menu_item_fixture()

    %{menu_item: menu_item}
  end
end
