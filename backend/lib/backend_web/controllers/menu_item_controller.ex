defmodule BackendWeb.MenuItemController do
  use BackendWeb, :controller

  alias Backend.Menu
  alias Backend.Menu.MenuItem

  action_fallback BackendWeb.FallbackController

  def index(conn, _params) do
    menu_items = Menu.list_menu_items()
    render(conn, :index, menu_items: menu_items)
  end

  def create(conn, %{"menu_item" => menu_item_params}) do
    with {:ok, %MenuItem{} = menu_item} <- Menu.create_menu_item(menu_item_params) do
      conn
      |> put_status(:created)
      |> put_resp_header("location", ~p"/api/menu_items/#{menu_item}")
      |> render(:show, menu_item: menu_item)
    end
  end

  def show(conn, %{"id" => id}) do
    menu_item = Menu.get_menu_item!(id)
    render(conn, :show, menu_item: menu_item)
  end

  def update(conn, %{"id" => id, "menu_item" => menu_item_params}) do
    menu_item = Menu.get_menu_item!(id)

    with {:ok, %MenuItem{} = updated_item} <- Menu.update_menu_item(menu_item, menu_item_params) do
      render(conn, :show, menu_item: updated_item)
    end
  end

  def delete(conn, %{"id" => id}) do
    menu_item = Menu.get_menu_item!(id)

    with {:ok, %MenuItem{}} <- Menu.delete_menu_item(menu_item) do
      send_resp(conn, :no_content, "")
    end
  end
end
