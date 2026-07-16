defmodule BackendWeb.Router do
  use BackendWeb, :router

  pipeline :api do
    plug :accepts, ["json"]
  end

  pipeline :owner_auth do
    plug BackendWeb.Plugs.RequireOwnerToken
  end

  scope "/api", BackendWeb do
    pipe_through :api

    resources "/menu_items", MenuItemController, only: [:index, :show]
  end

  scope "/api", BackendWeb do
    pipe_through [:api, :owner_auth]

    resources "/menu_items", MenuItemController, only: [:create, :update, :delete]
  end
end
