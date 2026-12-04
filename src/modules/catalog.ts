export const catalog = {
  "farms": {
    "group": "farms",
    "mode": "master",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "phone",
        "type": "VARCHAR(20)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "email",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "address",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "village",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "city",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "district",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "state",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "postal_code",
        "type": "VARCHAR(10)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "latitude",
        "type": "NUMERIC(10,7)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "longitude",
        "type": "NUMERIC(10,7)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "established_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "area",
        "type": "NUMERIC(12,3)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "area_unit",
        "type": "VARCHAR(20)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "employees": {
    "group": "employees",
    "mode": "master",
    "fields": [
      {
        "name": "employee_code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "first_name",
        "type": "VARCHAR(100)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "last_name",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "phone",
        "type": "VARCHAR(20)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "email",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "date_of_birth",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "gender",
        "type": "VARCHAR(20)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "address",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "designation_id",
        "type": "UUID",
        "required": true,
        "ref": "designations",
        "options": []
      },
      {
        "name": "reporting_manager_id",
        "type": "UUID",
        "required": false,
        "ref": "employees",
        "options": []
      },
      {
        "name": "joining_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "relieving_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "employment_type",
        "type": "VARCHAR(30)",
        "required": false,
        "ref": null,
        "options": [
          "PERMANENT",
          "TEMPORARY",
          "CONTRACT"
        ]
      },
      {
        "name": "salary_type",
        "type": "VARCHAR(20)",
        "required": false,
        "ref": null,
        "options": [
          "DAILY",
          "WEEKLY",
          "MONTHLY"
        ]
      },
      {
        "name": "salary_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "emergency_contact_name",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "emergency_contact_phone",
        "type": "VARCHAR(20)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "profile_image_url",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "designations": {
    "group": "employees",
    "mode": "master",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "description",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "employee_farm_assignments": {
    "group": "employees",
    "mode": "master",
    "fields": [
      {
        "name": "employee_id",
        "type": "UUID",
        "required": true,
        "ref": "employees",
        "options": []
      },
      {
        "name": "farm_id",
        "type": "UUID",
        "required": true,
        "ref": "farms",
        "options": []
      },
      {
        "name": "assignment_role",
        "type": "VARCHAR(50)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "assigned_from",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "assigned_to",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_primary",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "employee_shed_assignments": {
    "group": "employees",
    "mode": "master",
    "fields": [
      {
        "name": "employee_id",
        "type": "UUID",
        "required": true,
        "ref": "employees",
        "options": []
      },
      {
        "name": "shed_id",
        "type": "UUID",
        "required": true,
        "ref": "sheds",
        "options": []
      },
      {
        "name": "assignment_role",
        "type": "VARCHAR(50)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "assigned_from",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "assigned_to",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_primary",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "sheds": {
    "group": "sheds",
    "mode": "master",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "farm_id",
        "type": "UUID",
        "required": true,
        "ref": "farms",
        "options": []
      },
      {
        "name": "shed_type",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": [
          "BROODING",
          "GROWING",
          "PRE_LAYER",
          "LAYER",
          "MULTI_PURPOSE"
        ]
      },
      {
        "name": "housing_type",
        "type": "VARCHAR(30)",
        "required": false,
        "ref": null,
        "options": [
          "CAGE",
          "DEEP_LITTER",
          "FREE_RANGE",
          "AVIARY"
        ]
      },
      {
        "name": "capacity",
        "type": "INTEGER",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "number_of_rows",
        "type": "INTEGER",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "number_of_cages",
        "type": "INTEGER",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "length",
        "type": "NUMERIC(10,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "width",
        "type": "NUMERIC(10,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "dimension_unit",
        "type": "VARCHAR(10)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "feeding_system",
        "type": "VARCHAR(30)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "watering_system",
        "type": "VARCHAR(30)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "ventilation_type",
        "type": "VARCHAR(30)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "construction_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "operational_status",
        "type": "VARCHAR(30)",
        "required": false,
        "ref": null,
        "options": [
          "OPERATIONAL",
          "MAINTENANCE",
          "INACTIVE"
        ]
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "flocks": {
    "group": "flocks",
    "mode": "read",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "breed_id",
        "type": "UUID",
        "required": true,
        "ref": "breeds",
        "options": []
      },
      {
        "name": "supplier_id",
        "type": "UUID",
        "required": false,
        "ref": "suppliers",
        "options": []
      },
      {
        "name": "hatch_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "arrival_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "initial_bird_count",
        "type": "INTEGER",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "purchase_rate_per_bird",
        "type": "NUMERIC(18,4)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "arrival_weight_grams",
        "type": "NUMERIC(10,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "production_stage",
        "type": "VARCHAR(30)",
        "required": false,
        "ref": null,
        "options": [
          "BROODING",
          "GROWING",
          "PRE_LAYER",
          "LAYER",
          "END_OF_PRODUCTION"
        ]
      },
      {
        "name": "expected_production_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "actual_production_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "expected_closure_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "closed_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "breeds": {
    "group": "flocks",
    "mode": "master",
    "fields": [
      {
        "name": "name",
        "type": "VARCHAR(100)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "manufacturer",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "expected_production_start_week",
        "type": "INTEGER",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "expected_production_end_week",
        "type": "INTEGER",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "description",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "flock_shed_assignments": {
    "group": "flocks",
    "mode": "read",
    "fields": [
      {
        "name": "flock_id",
        "type": "UUID",
        "required": true,
        "ref": "flocks",
        "options": []
      },
      {
        "name": "shed_id",
        "type": "UUID",
        "required": true,
        "ref": "sheds",
        "options": []
      },
      {
        "name": "assigned_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "released_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "initial_assigned_count",
        "type": "INTEGER",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "flock_bird_transactions": {
    "group": "flocks",
    "mode": "read",
    "fields": [
      {
        "name": "flock_id",
        "type": "UUID",
        "required": true,
        "ref": "flocks",
        "options": []
      },
      {
        "name": "shed_id",
        "type": "UUID",
        "required": true,
        "ref": "sheds",
        "options": []
      },
      {
        "name": "quantity",
        "type": "INTEGER",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "transaction_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "transaction_type",
        "type": "VARCHAR(40)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "direction",
        "type": "VARCHAR(10)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "reference_type",
        "type": "VARCHAR(50)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "reference_id",
        "type": "UUID",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "idempotency_key",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "created_by",
        "type": "UUID",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "flock_transfers": {
    "group": "flocks",
    "mode": "draft",
    "fields": [
      {
        "name": "transfer_number",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "flock_id",
        "type": "UUID",
        "required": true,
        "ref": "flocks",
        "options": []
      },
      {
        "name": "source_shed_id",
        "type": "UUID",
        "required": true,
        "ref": "sheds",
        "options": []
      },
      {
        "name": "destination_shed_id",
        "type": "UUID",
        "required": true,
        "ref": "sheds",
        "options": []
      },
      {
        "name": "transfer_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "bird_count",
        "type": "INTEGER",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "reason",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "egg_productions": {
    "group": "egg-production",
    "mode": "draft",
    "fields": [
      {
        "name": "farm_id",
        "type": "UUID",
        "required": true,
        "ref": "farms",
        "options": []
      },
      {
        "name": "shed_id",
        "type": "UUID",
        "required": true,
        "ref": "sheds",
        "options": []
      },
      {
        "name": "flock_id",
        "type": "UUID",
        "required": true,
        "ref": "flocks",
        "options": []
      },
      {
        "name": "warehouse_id",
        "type": "UUID",
        "required": true,
        "ref": "warehouses",
        "options": []
      },
      {
        "name": "production_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "collection_shift",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": [
          "MORNING",
          "AFTERNOON",
          "EVENING",
          "DAILY"
        ]
      },
      {
        "name": "live_hen_count",
        "type": "INTEGER",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "total_eggs",
        "type": "INTEGER",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "average_egg_weight",
        "type": "NUMERIC(10,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "egg_production_items": {
    "group": "egg-production",
    "mode": "read",
    "fields": [
      {
        "name": "egg_production_id",
        "type": "UUID",
        "required": true,
        "ref": "egg_productions",
        "options": []
      },
      {
        "name": "egg_grade_id",
        "type": "UUID",
        "required": true,
        "ref": "egg_grades",
        "options": []
      },
      {
        "name": "quantity",
        "type": "INTEGER",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "average_weight",
        "type": "NUMERIC(10,2)",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "egg_grades": {
    "group": "egg-production",
    "mode": "master",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "inventory_item_id",
        "type": "UUID",
        "required": true,
        "ref": "items",
        "options": []
      },
      {
        "name": "minimum_weight",
        "type": "NUMERIC(10,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "maximum_weight",
        "type": "NUMERIC(10,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_saleable",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "feed_consumptions": {
    "group": "inventory",
    "mode": "draft",
    "fields": [
      {
        "name": "farm_id",
        "type": "UUID",
        "required": true,
        "ref": "farms",
        "options": []
      },
      {
        "name": "shed_id",
        "type": "UUID",
        "required": true,
        "ref": "sheds",
        "options": []
      },
      {
        "name": "flock_id",
        "type": "UUID",
        "required": true,
        "ref": "flocks",
        "options": []
      },
      {
        "name": "warehouse_id",
        "type": "UUID",
        "required": true,
        "ref": "warehouses",
        "options": []
      },
      {
        "name": "item_id",
        "type": "UUID",
        "required": true,
        "ref": "items",
        "options": []
      },
      {
        "name": "consumption_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "live_bird_count",
        "type": "INTEGER",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "quantity_kg",
        "type": "NUMERIC(18,3)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "unit_cost",
        "type": "NUMERIC(18,4)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "total_cost",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "feed_types": {
    "group": "inventory",
    "mode": "master",
    "fields": [
      {
        "name": "item_id",
        "type": "UUID",
        "required": true,
        "ref": "items",
        "options": []
      },
      {
        "name": "production_stage",
        "type": "VARCHAR(30)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "brand",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "manufacturer",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "protein_percentage",
        "type": "NUMERIC(5,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "calcium_percentage",
        "type": "NUMERIC(5,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "standard_bag_weight",
        "type": "NUMERIC(10,3)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "description",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "items": {
    "group": "inventory",
    "mode": "master",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "category_id",
        "type": "UUID",
        "required": true,
        "ref": "item_categories",
        "options": []
      },
      {
        "name": "unit_id",
        "type": "UUID",
        "required": true,
        "ref": "units",
        "options": []
      },
      {
        "name": "description",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "barcode",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "hsn_code",
        "type": "VARCHAR(20)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "gst_rate",
        "type": "NUMERIC(5,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "purchase_price",
        "type": "NUMERIC(18,4)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "selling_price",
        "type": "NUMERIC(18,4)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "minimum_stock",
        "type": "NUMERIC(18,3)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "maximum_stock",
        "type": "NUMERIC(18,3)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "reorder_quantity",
        "type": "NUMERIC(18,3)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "track_batch",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "track_expiry",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_purchasable",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_saleable",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "item_categories": {
    "group": "inventory",
    "mode": "master",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "parent_id",
        "type": "UUID",
        "required": false,
        "ref": "item_categories",
        "options": []
      },
      {
        "name": "description",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "units": {
    "group": "inventory",
    "mode": "master",
    "fields": [
      {
        "name": "name",
        "type": "VARCHAR(50)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "symbol",
        "type": "VARCHAR(10)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "allow_decimal",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "item_unit_conversions": {
    "group": "inventory",
    "mode": "master",
    "fields": [
      {
        "name": "item_id",
        "type": "UUID",
        "required": true,
        "ref": "items",
        "options": []
      },
      {
        "name": "from_unit_id",
        "type": "UUID",
        "required": true,
        "ref": "units",
        "options": []
      },
      {
        "name": "to_unit_id",
        "type": "UUID",
        "required": true,
        "ref": "units",
        "options": []
      },
      {
        "name": "conversion_factor",
        "type": "NUMERIC(18,6)",
        "required": true,
        "ref": null,
        "options": []
      }
    ]
  },
  "warehouses": {
    "group": "inventory",
    "mode": "master",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "farm_id",
        "type": "UUID",
        "required": true,
        "ref": "farms",
        "options": []
      },
      {
        "name": "warehouse_type",
        "type": "VARCHAR(30)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "location",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "manager_id",
        "type": "UUID",
        "required": false,
        "ref": "employees",
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "stock_batches": {
    "group": "inventory",
    "mode": "read",
    "fields": [
      {
        "name": "item_id",
        "type": "UUID",
        "required": true,
        "ref": "items",
        "options": []
      },
      {
        "name": "batch_number",
        "type": "VARCHAR(100)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "manufacturing_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "expiry_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "supplier_id",
        "type": "UUID",
        "required": false,
        "ref": "suppliers",
        "options": []
      }
    ]
  },
  "stock_balances": {
    "group": "inventory",
    "mode": "read",
    "fields": [
      {
        "name": "warehouse_id",
        "type": "UUID",
        "required": true,
        "ref": "warehouses",
        "options": []
      },
      {
        "name": "item_id",
        "type": "UUID",
        "required": true,
        "ref": "items",
        "options": []
      },
      {
        "name": "batch_id",
        "type": "UUID",
        "required": false,
        "ref": "stock_batches",
        "options": []
      },
      {
        "name": "available_quantity",
        "type": "NUMERIC(18,3)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "average_unit_cost",
        "type": "NUMERIC(18,4)",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "stock_transactions": {
    "group": "inventory",
    "mode": "read",
    "fields": [
      {
        "name": "warehouse_id",
        "type": "UUID",
        "required": true,
        "ref": "warehouses",
        "options": []
      },
      {
        "name": "item_id",
        "type": "UUID",
        "required": true,
        "ref": "items",
        "options": []
      },
      {
        "name": "batch_id",
        "type": "UUID",
        "required": false,
        "ref": "stock_batches",
        "options": []
      },
      {
        "name": "quantity",
        "type": "NUMERIC(18,3)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "unit_cost",
        "type": "NUMERIC(18,4)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "total_cost",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "transaction_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "transaction_type",
        "type": "VARCHAR(40)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "direction",
        "type": "VARCHAR(10)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "reference_type",
        "type": "VARCHAR(50)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "reference_id",
        "type": "UUID",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "idempotency_key",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "created_by",
        "type": "UUID",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "stock_transfers": {
    "group": "inventory",
    "mode": "draft",
    "fields": [
      {
        "name": "transfer_number",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "source_warehouse_id",
        "type": "UUID",
        "required": true,
        "ref": "warehouses",
        "options": []
      },
      {
        "name": "destination_warehouse_id",
        "type": "UUID",
        "required": true,
        "ref": "warehouses",
        "options": []
      },
      {
        "name": "transfer_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "stock_transfer_items": {
    "group": "inventory",
    "mode": "read",
    "fields": [
      {
        "name": "stock_transfer_id",
        "type": "UUID",
        "required": true,
        "ref": "stock_transfers",
        "options": []
      },
      {
        "name": "item_id",
        "type": "UUID",
        "required": true,
        "ref": "items",
        "options": []
      },
      {
        "name": "batch_id",
        "type": "UUID",
        "required": false,
        "ref": "stock_batches",
        "options": []
      },
      {
        "name": "quantity",
        "type": "NUMERIC(18,3)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "unit_cost",
        "type": "NUMERIC(18,4)",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "suppliers": {
    "group": "purchases",
    "mode": "master",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "contact_person",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "phone",
        "type": "VARCHAR(20)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "email",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "address",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "city",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "state",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "postal_code",
        "type": "VARCHAR(10)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "gst_number",
        "type": "VARCHAR(15)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "credit_days",
        "type": "INTEGER",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "credit_limit",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "purchases": {
    "group": "purchases",
    "mode": "draft",
    "fields": [
      {
        "name": "farm_id",
        "type": "UUID",
        "required": true,
        "ref": "farms",
        "options": []
      },
      {
        "name": "warehouse_id",
        "type": "UUID",
        "required": true,
        "ref": "warehouses",
        "options": []
      },
      {
        "name": "supplier_id",
        "type": "UUID",
        "required": true,
        "ref": "suppliers",
        "options": []
      },
      {
        "name": "purchase_number",
        "type": "VARCHAR(50)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "purchase_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "due_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "supplier_invoice_number",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "subtotal",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "discount_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "tax_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "total_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "transport_charge",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "other_charges",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "round_off",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "purchase_items": {
    "group": "purchases",
    "mode": "read",
    "fields": [
      {
        "name": "purchase_id",
        "type": "UUID",
        "required": true,
        "ref": "purchases",
        "options": []
      },
      {
        "name": "item_id",
        "type": "UUID",
        "required": true,
        "ref": "items",
        "options": []
      },
      {
        "name": "batch_id",
        "type": "UUID",
        "required": false,
        "ref": "stock_batches",
        "options": []
      },
      {
        "name": "unit_id",
        "type": "UUID",
        "required": true,
        "ref": "units",
        "options": []
      },
      {
        "name": "quantity",
        "type": "NUMERIC(18,3)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "base_quantity",
        "type": "NUMERIC(18,3)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "conversion_factor",
        "type": "NUMERIC(18,6)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "unit_price",
        "type": "NUMERIC(18,4)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "unit_cost",
        "type": "NUMERIC(18,4)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "discount_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "tax_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "total_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "tax_rate",
        "type": "NUMERIC(5,2)",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "purchase_payments": {
    "group": "purchases",
    "mode": "draft",
    "fields": [
      {
        "name": "purchase_id",
        "type": "UUID",
        "required": true,
        "ref": "purchases",
        "options": []
      },
      {
        "name": "payment_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "amount",
        "type": "NUMERIC(18,2)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "payment_method",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": [
          "CASH",
          "UPI",
          "BANK_TRANSFER",
          "CHEQUE",
          "CARD",
          "OTHER"
        ]
      },
      {
        "name": "account_id",
        "type": "UUID",
        "required": true,
        "ref": "accounts",
        "options": []
      },
      {
        "name": "reference_number",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "customers": {
    "group": "sales",
    "mode": "master",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "contact_person",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "phone",
        "type": "VARCHAR(20)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "email",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "address",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "city",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "state",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "postal_code",
        "type": "VARCHAR(10)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "gst_number",
        "type": "VARCHAR(15)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "credit_days",
        "type": "INTEGER",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "credit_limit",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "customer_type",
        "type": "VARCHAR(30)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "sales": {
    "group": "sales",
    "mode": "draft",
    "fields": [
      {
        "name": "farm_id",
        "type": "UUID",
        "required": true,
        "ref": "farms",
        "options": []
      },
      {
        "name": "warehouse_id",
        "type": "UUID",
        "required": true,
        "ref": "warehouses",
        "options": []
      },
      {
        "name": "customer_id",
        "type": "UUID",
        "required": true,
        "ref": "customers",
        "options": []
      },
      {
        "name": "invoice_number",
        "type": "VARCHAR(50)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "sale_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "due_date",
        "type": "DATE",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "subtotal",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "discount_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "tax_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "total_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "delivery_charge",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "round_off",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "sale_items": {
    "group": "sales",
    "mode": "read",
    "fields": [
      {
        "name": "sale_id",
        "type": "UUID",
        "required": true,
        "ref": "sales",
        "options": []
      },
      {
        "name": "item_id",
        "type": "UUID",
        "required": true,
        "ref": "items",
        "options": []
      },
      {
        "name": "batch_id",
        "type": "UUID",
        "required": false,
        "ref": "stock_batches",
        "options": []
      },
      {
        "name": "unit_id",
        "type": "UUID",
        "required": true,
        "ref": "units",
        "options": []
      },
      {
        "name": "quantity",
        "type": "NUMERIC(18,3)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "base_quantity",
        "type": "NUMERIC(18,3)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "conversion_factor",
        "type": "NUMERIC(18,6)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "unit_price",
        "type": "NUMERIC(18,4)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "unit_cost",
        "type": "NUMERIC(18,4)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "discount_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "tax_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "total_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "tax_rate",
        "type": "NUMERIC(5,2)",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "sale_payments": {
    "group": "sales",
    "mode": "draft",
    "fields": [
      {
        "name": "sale_id",
        "type": "UUID",
        "required": true,
        "ref": "sales",
        "options": []
      },
      {
        "name": "payment_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "amount",
        "type": "NUMERIC(18,2)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "payment_method",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": [
          "CASH",
          "UPI",
          "BANK_TRANSFER",
          "CHEQUE",
          "CARD",
          "OTHER"
        ]
      },
      {
        "name": "account_id",
        "type": "UUID",
        "required": true,
        "ref": "accounts",
        "options": []
      },
      {
        "name": "reference_number",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "expenses": {
    "group": "accounts",
    "mode": "draft",
    "fields": [
      {
        "name": "farm_id",
        "type": "UUID",
        "required": false,
        "ref": "farms",
        "options": []
      },
      {
        "name": "shed_id",
        "type": "UUID",
        "required": false,
        "ref": "sheds",
        "options": []
      },
      {
        "name": "flock_id",
        "type": "UUID",
        "required": false,
        "ref": "flocks",
        "options": []
      },
      {
        "name": "category_id",
        "type": "UUID",
        "required": true,
        "ref": "expense_categories",
        "options": []
      },
      {
        "name": "expense_number",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "expense_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "description",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "tax_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "total_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "payment_method",
        "type": "VARCHAR(30)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "account_id",
        "type": "UUID",
        "required": true,
        "ref": "accounts",
        "options": []
      },
      {
        "name": "paid_to",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "reference_number",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "receipt_url",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "notes",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "expense_categories": {
    "group": "accounts",
    "mode": "master",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "account_id",
        "type": "UUID",
        "required": true,
        "ref": "accounts",
        "options": []
      },
      {
        "name": "description",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "accounts": {
    "group": "accounts",
    "mode": "master",
    "fields": [
      {
        "name": "parent_account_id",
        "type": "UUID",
        "required": false,
        "ref": "accounts",
        "options": []
      },
      {
        "name": "account_code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "account_name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "account_type",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": [
          "ASSET",
          "LIABILITY",
          "EQUITY",
          "INCOME",
          "EXPENSE"
        ]
      },
      {
        "name": "description",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "journal_entries": {
    "group": "accounts",
    "mode": "draft",
    "fields": [
      {
        "name": "entry_number",
        "type": "VARCHAR(50)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "entry_date",
        "type": "DATE",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "reference_type",
        "type": "VARCHAR(50)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "reference_id",
        "type": "UUID",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "description",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "created_by",
        "type": "UUID",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "posted_by",
        "type": "UUID",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "posted_at",
        "type": "TIMESTAMPTZ",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "reversal_of_id",
        "type": "UUID",
        "required": false,
        "ref": "journal_entries",
        "options": []
      }
    ]
  },
  "journal_entry_lines": {
    "group": "accounts",
    "mode": "read",
    "fields": [
      {
        "name": "journal_entry_id",
        "type": "UUID",
        "required": true,
        "ref": "journal_entries",
        "options": []
      },
      {
        "name": "account_id",
        "type": "UUID",
        "required": true,
        "ref": "accounts",
        "options": []
      },
      {
        "name": "farm_id",
        "type": "UUID",
        "required": false,
        "ref": "farms",
        "options": []
      },
      {
        "name": "customer_id",
        "type": "UUID",
        "required": false,
        "ref": "customers",
        "options": []
      },
      {
        "name": "supplier_id",
        "type": "UUID",
        "required": false,
        "ref": "suppliers",
        "options": []
      },
      {
        "name": "debit_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "credit_amount",
        "type": "NUMERIC(18,2)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "description",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "organizations": {
    "group": "settings",
    "mode": "master",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(200)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "owner_name",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "phone",
        "type": "VARCHAR(20)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "email",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "address",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "city",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "district",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "state",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "country",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "postal_code",
        "type": "VARCHAR(10)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "gst_number",
        "type": "VARCHAR(15)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "logo_url",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "currency",
        "type": "VARCHAR(3)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "timezone",
        "type": "VARCHAR(50)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "organization_settings": {
    "group": "settings",
    "mode": "master",
    "fields": [
      {
        "name": "setting_key",
        "type": "VARCHAR(100)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "setting_value",
        "type": "JSONB",
        "required": true,
        "ref": null,
        "options": []
      }
    ]
  },
  "roles": {
    "group": "settings",
    "mode": "read",
    "fields": [
      {
        "name": "code",
        "type": "VARCHAR(30)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "description",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_system_role",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "permissions": {
    "group": "settings",
    "mode": "read",
    "fields": [
      {
        "name": "module",
        "type": "VARCHAR(100)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "action",
        "type": "VARCHAR(50)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "code",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "description",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "users": {
    "group": "settings",
    "mode": "read",
    "fields": [
      {
        "name": "employee_id",
        "type": "UUID",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "name",
        "type": "VARCHAR(150)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "username",
        "type": "VARCHAR(100)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "email",
        "type": "VARCHAR(150)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "phone",
        "type": "VARCHAR(20)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "profile_image_url",
        "type": "TEXT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "is_active",
        "type": "BOOLEAN",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "last_login_at",
        "type": "TIMESTAMPTZ",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "user_roles": {
    "group": "settings",
    "mode": "read",
    "fields": []
  },
  "role_permissions": {
    "group": "settings",
    "mode": "read",
    "fields": []
  },
  "audit_logs": {
    "group": "settings",
    "mode": "read",
    "fields": [
      {
        "name": "user_id",
        "type": "UUID",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "module",
        "type": "VARCHAR(100)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "action",
        "type": "VARCHAR(50)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "entity_type",
        "type": "VARCHAR(100)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "entity_id",
        "type": "UUID",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "old_values",
        "type": "JSONB",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "new_values",
        "type": "JSONB",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "ip_address",
        "type": "INET",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "document_sequences": {
    "group": "settings",
    "mode": "read",
    "fields": [
      {
        "name": "document_type",
        "type": "VARCHAR(50)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "prefix",
        "type": "VARCHAR(20)",
        "required": true,
        "ref": null,
        "options": []
      },
      {
        "name": "financial_year",
        "type": "VARCHAR(10)",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "current_number",
        "type": "BIGINT",
        "required": false,
        "ref": null,
        "options": []
      },
      {
        "name": "padding_length",
        "type": "INTEGER",
        "required": false,
        "ref": null,
        "options": []
      }
    ]
  },
  "vw_flock_live_birds": {
    "group": "reports",
    "mode": "read",
    "fields": []
  },
  "vw_shed_occupancy": {
    "group": "reports",
    "mode": "read",
    "fields": []
  },
  "vw_farm_summary": {
    "group": "reports",
    "mode": "read",
    "fields": []
  },
  "vw_daily_egg_production": {
    "group": "reports",
    "mode": "read",
    "fields": []
  },
  "vw_daily_feed_consumption": {
    "group": "reports",
    "mode": "read",
    "fields": []
  },
  "vw_inventory_stock": {
    "group": "reports",
    "mode": "read",
    "fields": []
  },
  "vw_low_stock_items": {
    "group": "reports",
    "mode": "read",
    "fields": []
  },
  "vw_customer_outstanding": {
    "group": "reports",
    "mode": "read",
    "fields": []
  },
  "vw_supplier_outstanding": {
    "group": "reports",
    "mode": "read",
    "fields": []
  },
  "vw_daily_sales": {
    "group": "reports",
    "mode": "read",
    "fields": []
  },
  "vw_daily_expenses": {
    "group": "reports",
    "mode": "read",
    "fields": []
  },
  "vw_account_balances": {
    "group": "reports",
    "mode": "read",
    "fields": []
  }
} as const;
