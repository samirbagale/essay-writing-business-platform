import { useSelector } from 'react-redux';

const RoleBasedAccess = ({ children, type }) => {
  const roles = useSelector((state) => state?.global?.profile?.role);

  const RESTRICTED_MODULES = {
    owner: [],
    agent: [
      'Agents',
      'Billings',
      'agentsFilter',
      'createAgentButton',
      'agentNumberPopup',
      'buyNumber',
    ], // Agents ==> Sidebar > Agents
  };

  const accessPermissions =
    roles?.length > 0 &&
    [...roles].map((item) => {
      return RESTRICTED_MODULES[item];
    });

  if (accessPermissions && accessPermissions.flat(Infinity).includes(type))
    return;

  return children;
};

export default RoleBasedAccess;
