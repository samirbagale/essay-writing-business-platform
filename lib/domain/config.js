export const NETWORK_CONFIG = { response_formatter: api_response_formatter };

export const AUTH_CONFIG = {
  auth_token_response_formatter: auth_token_response_formatter,
  refresh_token_response_formatter: refresh_token_response_formatter,
};

export const APP_CONFIG = {
  NETWORK_CONFIG,
  AUTH_CONFIG,
};

export default APP_CONFIG;

function api_response_formatter(response_data) {
  response_data = JSON.parse(response_data);
  return {
    data: response_data.responseObject,
    meta: response_data.meta,
    raw: response_data,
    message: response_data.message,
    error_message: response_data.error_message,
    validation_errors: response_data.validation_errors,
  };
}

// function auth_token_response_formatter(response_data) {
//   // let { access, refresh, user } = response_data.raw;
//   let { token, role, email, name, id, has_groups, workspace } = response_data.raw;

//   return {
//     // access_token: access,
//     // refresh_token: refresh,
//     access_token: token,
//     refresh_token: token,
//     has_groups,
//     workspace,
//     user: { role, email, name, id },
//   };
// }

function auth_token_response_formatter(response_data) {
  const { accessToken, refreshToken, role, email, name, id, organizationId } =
    response_data;
  console.log('AUTH_RESPONSE', response_data);
  return {
    access_token: accessToken,
    refresh_token: refreshToken,
    user: { role, email, name, id, organizationId },
    auth_response: response_data,
  };
}

function refresh_token_response_formatter(response_data) {
  let { access, refresh, user } = response_data.raw;

  return {
    access_token: access,
    refresh_token: refresh,
    user,
  };
}
