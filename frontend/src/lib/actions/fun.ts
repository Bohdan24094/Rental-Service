import getListingById from "./listing/get-by-id";
import getListings from "./listing/get-listings";
import getMyListings from "./listing/get-my-listings";
import publish from "./listing/publish";
import remove from "./listing/remove";
import statusUpdate from "./listing/status-update";
import updateListing from "./listing/update-listing";
import addFromFavorites from "./user/add-to-favorites";
import getMe from "./user/get-me";
import getSaved from "./user/get-saved";
import getSavedIds from "./user/get-saved-ids";
import removeFromFavorites from "./user/remove-from-favorites";
import updateUser from "./user/update-user";

const listing = {
  getListingById: getListingById,
  getMyListings: getMyListings,
  statusUpdate: statusUpdate,
  getListings: getListings,
  update: updateListing,
  publish: publish,
  remove: remove,
};
const user = {
  getMe: getMe,
  update: updateUser,
  getSaved: getSaved,
  getSavedIds: getSavedIds,
  addFromFavorites: addFromFavorites,
  removeFromFavorites: removeFromFavorites,
};

export { listing, user };
