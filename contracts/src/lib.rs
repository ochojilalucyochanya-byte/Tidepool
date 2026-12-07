//! Stellar App Directory AppRegistry — the on-chain registry behind
//! the directory of Stellar apps.
//!
//! The admin registers each app by name, together with the app's
//! Soroban contract address and a category string (e.g. "DeFi",
//! "Payments", "Wallet"). Apps are stored keyed by name, and an
//! ordered list of names keeps `list_apps` in registration order.
//!
//! Rules enforced on-chain:
//! - Only the admin can call `register_app`, `update_app`, and
//!   `remove_app` (via `require_auth`).
//! - Names must be non-empty and unique; registering a duplicate name
//!   fails.
//! - `update_app` and `remove_app` fail for an unknown name, and
//!   `get_app` fails for an unregistered name.
//!
//! The registry stores the real contract addresses supplied at
//! registration time. The registry itself has no address until it is
//! deployed.
//!
//! Source only — this contract is NOT deployed anywhere, and no
//! contract address is claimed in this repo.

#![no_std]

use soroban_sdk::{
    contract, contracterror, contractevent, contractimpl, contracttype, Address, Env, Map, String,
    Vec,
};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub enum DataKey {
    Admin,
    Apps,
    Names,
}

/// One registered app: its display name, its Soroban contract address,
/// and its category (e.g. "DeFi", "Payments", "Wallet").
#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct App {
    pub name: String,
    pub contract_id: Address,
    pub category: String,
}

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum RegistryError {
    AlreadyInitialized = 1,
    NotInitialized = 2,
    AppExists = 3,
    AppNotFound = 4,
    EmptyName = 5,
    EmptyCategory = 6,
}

#[contract]
pub struct AppRegistry;

/// Emitted by `init`.
#[contractevent(topics = ["init"])]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct RegistryInitialized {
    #[topic]
    pub admin: Address,
}

/// Emitted by `register_app`.
#[contractevent(topics = ["registered"])]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct AppRegistered {
    #[topic]
    pub name: String,
    pub contract_id: Address,
    pub category: String,
}

/// Emitted by `update_app`.
#[contractevent(topics = ["updated"])]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct AppUpdated {
    #[topic]
    pub name: String,
    pub contract_id: Address,
    pub category: String,
}

/// Emitted by `remove_app`.
#[contractevent(topics = ["removed"])]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct AppRemoved {
    #[topic]
    pub name: String,
}

fn get_admin(env: &Env) -> Result<Address, RegistryError> {
    env.storage()
        .instance()
        .get(&DataKey::Admin)
        .ok_or(RegistryError::NotInitialized)
}

fn get_apps(env: &Env) -> Map<String, App> {
    env.storage()
        .instance()
        .get(&DataKey::Apps)
        .unwrap_or(Map::new(env))
}

fn set_apps(env: &Env, apps: &Map<String, App>) {
    env.storage().instance().set(&DataKey::Apps, apps);
}

fn get_names(env: &Env) -> Vec<String> {
    env.storage()
        .instance()
        .get(&DataKey::Names)
        .unwrap_or(Vec::new(env))
}

fn set_names(env: &Env, names: &Vec<String>) {
    env.storage().instance().set(&DataKey::Names, names);
}

fn get_app(env: &Env, name: &String) -> Result<App, RegistryError> {
    get_apps(env).get(name.clone()).ok_or(RegistryError::AppNotFound)
}

#[contractimpl]
impl AppRegistry {
    /// Set the admin. Can only be called once; the admin must
    /// authorize the call.
    pub fn init(env: Env, admin: Address) -> Result<(), RegistryError> {
        if env.storage().instance().has(&DataKey::Admin) {
            return Err(RegistryError::AlreadyInitialized);
        }
        admin.require_auth();
        let storage = env.storage().instance();
        storage.set(&DataKey::Admin, &admin);
        storage.set(&DataKey::Apps, &Map::<String, App>::new(&env));
        storage.set(&DataKey::Names, &Vec::<String>::new(&env));
        RegistryInitialized { admin }.publish(&env);
        Ok(())
    }

    /// Register an app. Admin only. The name must be non-empty and not
    /// already registered; the category must be non-empty.
    pub fn register_app(
        env: Env,
        name: String,
        contract_id: Address,
        category: String,
    ) -> Result<(), RegistryError> {
        let admin = get_admin(&env)?;
        admin.require_auth();
        if name.is_empty() {
            return Err(RegistryError::EmptyName);
        }
        if category.is_empty() {
            return Err(RegistryError::EmptyCategory);
        }
        let mut apps = get_apps(&env);
        if apps.contains_key(name.clone()) {
            return Err(RegistryError::AppExists);
        }
        apps.set(
            name.clone(),
            App {
                name: name.clone(),
                contract_id: contract_id.clone(),
                category: category.clone(),
            },
        );
        set_apps(&env, &apps);
        let mut names = get_names(&env);
        names.push_back(name.clone());
        set_names(&env, &names);
        AppRegistered {
            name,
            contract_id,
            category,
        }
        .publish(&env);
        Ok(())
    }

    /// Update an existing app's contract address and category. Admin
    /// only. Fails for an unknown name.
    pub fn update_app(
        env: Env,
        name: String,
        contract_id: Address,
        category: String,
    ) -> Result<(), RegistryError> {
        let admin = get_admin(&env)?;
        admin.require_auth();
        if category.is_empty() {
            return Err(RegistryError::EmptyCategory);
        }
        let mut apps = get_apps(&env);
        if !apps.contains_key(name.clone()) {
            return Err(RegistryError::AppNotFound);
        }
        apps.set(
            name.clone(),
            App {
                name: name.clone(),
                contract_id: contract_id.clone(),
                category: category.clone(),
            },
        );
        set_apps(&env, &apps);
        AppUpdated {
            name,
            contract_id,
            category,
        }
        .publish(&env);
        Ok(())
    }

    /// Return one app's details. Fails if the name is not registered.
    pub fn get_app(env: Env, name: String) -> Result<App, RegistryError> {
        get_app(&env, &name)
    }

    /// Return all registered apps, in registration order.
    pub fn list_apps(env: Env) -> Vec<App> {
        let apps = get_apps(&env);
        let mut out = Vec::new(&env);
        for name in get_names(&env).iter() {
            if let Some(app) = apps.get(name) {
                out.push_back(app);
            }
        }
        out
    }

    /// Remove an app. Admin only. Fails for an unknown name.
    pub fn remove_app(env: Env, name: String) -> Result<(), RegistryError> {
        let admin = get_admin(&env)?;
        admin.require_auth();
        let mut apps = get_apps(&env);
        if !apps.contains_key(name.clone()) {
            return Err(RegistryError::AppNotFound);
        }
        apps.remove(name.clone());
        set_apps(&env, &apps);
        let mut names = Vec::new(&env);
        for kept in get_names(&env).iter() {
            if kept != name {
                names.push_back(kept);
            }
        }
        set_names(&env, &names);
        AppRemoved { name }.publish(&env);
        Ok(())
    }

    // -- Views --

    pub fn admin(env: Env) -> Result<Address, RegistryError> {
        get_admin(&env)
    }

    pub fn app_count(env: Env) -> u32 {
        get_names(&env).len()
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::Address as _;
    use soroban_sdk::{Env, String as SorobanString};

    fn setup(env: &Env) -> (Address, AppRegistryClient<'_>, Address) {
        env.mock_all_auths();
        let contract_id = env.register(AppRegistry, ());
        let client = AppRegistryClient::new(env, &contract_id);
        let admin = Address::generate(env);
        client.init(&admin);
        (contract_id, client, admin)
    }

    fn register(
        client: &AppRegistryClient<'_>,
        env: &Env,
        name: &str,
        category: &str,
    ) -> Address {
        let contract_id = Address::generate(env);
        client.register_app(
            &SorobanString::from_str(env, name),
            &contract_id,
            &SorobanString::from_str(env, category),
        );
        contract_id
    }

    #[test]
    fn init_sets_admin_and_init_twice_fails() {
        let env = Env::default();
        let (_, client, admin) = setup(&env);
        assert_eq!(client.admin(), admin);
        assert_eq!(
            client.try_init(&admin),
            Err(Ok(RegistryError::AlreadyInitialized))
        );
    }

    #[test]
    fn register_stores_app_and_get_app_returns_it() {
        let env = Env::default();
        let (_, client, _) = setup(&env);
        let contract_id = register(&client, &env, "Blend", "DeFi");
        let app = client.get_app(&SorobanString::from_str(&env, "Blend"));
        assert_eq!(app.name, SorobanString::from_str(&env, "Blend"));
        assert_eq!(app.contract_id, contract_id);
        assert_eq!(app.category, SorobanString::from_str(&env, "DeFi"));
        assert_eq!(client.app_count(), 1);
    }

    #[test]
    fn list_apps_returns_apps_in_registration_order() {
        let env = Env::default();
        let (_, client, _) = setup(&env);
        register(&client, &env, "Blend", "DeFi");
        register(&client, &env, "Soroswap", "DeFi");
        register(&client, &env, "LOBSTR", "Wallet");
        let apps = client.list_apps();
        assert_eq!(apps.len(), 3);
        assert_eq!(apps.get(0).unwrap().name, SorobanString::from_str(&env, "Blend"));
        assert_eq!(apps.get(1).unwrap().name, SorobanString::from_str(&env, "Soroswap"));
        assert_eq!(apps.get(2).unwrap().name, SorobanString::from_str(&env, "LOBSTR"));
        assert_eq!(client.app_count(), 3);
    }

    #[test]
    fn duplicate_name_rejected() {
        let env = Env::default();
        let (_, client, _) = setup(&env);
        register(&client, &env, "Blend", "DeFi");
        let other = Address::generate(&env);
        assert_eq!(
            client.try_register_app(
                &SorobanString::from_str(&env, "Blend"),
                &other,
                &SorobanString::from_str(&env, "DeFi"),
            ),
            Err(Ok(RegistryError::AppExists))
        );
        assert_eq!(client.app_count(), 1);
    }

    #[test]
    fn empty_name_rejected() {
        let env = Env::default();
        let (_, client, _) = setup(&env);
        let contract_id = Address::generate(&env);
        assert_eq!(
            client.try_register_app(
                &SorobanString::from_str(&env, ""),
                &contract_id,
                &SorobanString::from_str(&env, "DeFi"),
            ),
            Err(Ok(RegistryError::EmptyName))
        );
        assert_eq!(client.app_count(), 0);
    }

    #[test]
    fn empty_category_rejected() {
        let env = Env::default();
        let (_, client, _) = setup(&env);
        let contract_id = Address::generate(&env);
        assert_eq!(
            client.try_register_app(
                &SorobanString::from_str(&env, "Blend"),
                &contract_id,
                &SorobanString::from_str(&env, ""),
            ),
            Err(Ok(RegistryError::EmptyCategory))
        );
        assert_eq!(client.app_count(), 0);
    }

    #[test]
    fn non_admin_cannot_register() {
        let env = Env::default();
        let (_, client, admin) = setup(&env);
        let contract_id = Address::generate(&env);
        // No authorization mocked for the register call, so the admin's
        // require_auth must fail and no app is created.
        assert!(client
            .mock_auths(&[])
            .try_register_app(
                &SorobanString::from_str(&env, "Blend"),
                &contract_id,
                &SorobanString::from_str(&env, "DeFi"),
            )
            .is_err());
        assert_eq!(client.admin(), admin);
        assert_eq!(client.app_count(), 0);
    }

    #[test]
    fn non_admin_cannot_update_or_remove() {
        let env = Env::default();
        let (_, client, _) = setup(&env);
        let contract_id = register(&client, &env, "Blend", "DeFi");
        let replacement = Address::generate(&env);
        assert!(client
            .mock_auths(&[])
            .try_update_app(
                &SorobanString::from_str(&env, "Blend"),
                &replacement,
                &SorobanString::from_str(&env, "Payments"),
            )
            .is_err());
        assert!(client
            .mock_auths(&[])
            .try_remove_app(&SorobanString::from_str(&env, "Blend"))
            .is_err());
        let app = client.get_app(&SorobanString::from_str(&env, "Blend"));
        assert_eq!(app.contract_id, contract_id);
        assert_eq!(app.category, SorobanString::from_str(&env, "DeFi"));
        assert_eq!(client.app_count(), 1);
    }

    #[test]
    fn update_changes_stored_details() {
        let env = Env::default();
        let (_, client, _) = setup(&env);
        register(&client, &env, "Blend", "DeFi");
        let new_contract = Address::generate(&env);
        client.update_app(
            &SorobanString::from_str(&env, "Blend"),
            &new_contract,
            &SorobanString::from_str(&env, "Lending"),
        );
        let app = client.get_app(&SorobanString::from_str(&env, "Blend"));
        assert_eq!(app.contract_id, new_contract);
        assert_eq!(app.category, SorobanString::from_str(&env, "Lending"));
        // Updating does not change the listing order or count.
        assert_eq!(client.app_count(), 1);
        assert_eq!(
            client.list_apps().get(0).unwrap().name,
            SorobanString::from_str(&env, "Blend")
        );
    }

    #[test]
    fn update_unknown_app_fails() {
        let env = Env::default();
        let (_, client, _) = setup(&env);
        let contract_id = Address::generate(&env);
        assert_eq!(
            client.try_update_app(
                &SorobanString::from_str(&env, "Nope"),
                &contract_id,
                &SorobanString::from_str(&env, "DeFi"),
            ),
            Err(Ok(RegistryError::AppNotFound))
        );
    }

    #[test]
    fn get_unknown_app_fails() {
        let env = Env::default();
        let (_, client, _) = setup(&env);
        assert_eq!(
            client.try_get_app(&SorobanString::from_str(&env, "Nope")),
            Err(Ok(RegistryError::AppNotFound))
        );
    }

    #[test]
    fn remove_deletes_app_and_list_no_longer_shows_it() {
        let env = Env::default();
        let (_, client, _) = setup(&env);
        register(&client, &env, "Blend", "DeFi");
        register(&client, &env, "Soroswap", "DeFi");
        register(&client, &env, "LOBSTR", "Wallet");
        client.remove_app(&SorobanString::from_str(&env, "Soroswap"));
        assert_eq!(
            client.try_get_app(&SorobanString::from_str(&env, "Soroswap")),
            Err(Ok(RegistryError::AppNotFound))
        );
        let apps = client.list_apps();
        assert_eq!(apps.len(), 2);
        assert_eq!(apps.get(0).unwrap().name, SorobanString::from_str(&env, "Blend"));
        assert_eq!(apps.get(1).unwrap().name, SorobanString::from_str(&env, "LOBSTR"));
        assert_eq!(client.app_count(), 2);
    }

    #[test]
    fn remove_unknown_app_fails() {
        let env = Env::default();
        let (_, client, _) = setup(&env);
        assert_eq!(
            client.try_remove_app(&SorobanString::from_str(&env, "Nope")),
            Err(Ok(RegistryError::AppNotFound))
        );
    }
}
