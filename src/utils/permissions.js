export const checkPermissions = (module, permission, user_type, type) => {
  if (permission) {
    if (user_type === type) {
      return permission.some((obj) => {
        // Remove any query parameters from the module path
        const [pathWithoutQuery] = module.split("?");

        // Replace `:id` in route patterns with a regex to match any non-slash sequence
        const routePattern = obj.route.replace(/:\w+/g, '[^/]+');
        const regex = new RegExp(`^${routePattern}$`);

        return regex.test(pathWithoutQuery); // Test if the path without query params matches
      });
    } else {
      return false;
    }
  } else {
    return false;
  }
};
