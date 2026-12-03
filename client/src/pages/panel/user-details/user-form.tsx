// UserForms.tsx
import { DatePickerV2 } from "@/components/custom ui/date-time-pickers";
import { FormFieldWrapper } from "@/components/custom ui/form-field-wrapper";
import { MultiSelect } from "@/components/custom ui/multi-select";
import { Input } from "@/components/ui/input";
import { useFilteredRoles } from "@/hooks/use-role";
import { useInventory } from "@/store/inventory";
import { userType } from "@/store/users";

interface UserFormProps {
  userData: Partial<userType>;
  isEditable: boolean;
  onInputChange: (
    field: keyof userType,
    value: string | string[] | Date,
  ) => void;
}

export const NameForm = ({
  userData,
  isEditable,
  onInputChange,
}: UserFormProps) => (
  <FormFieldWrapper
    LabelText="Name"
    LabelFor="firstNameField"
    Important={isEditable}
    className="gap-3"
  >
    <div className="flex flex-wrap sm:flex-nowrap gap-2">
      <Input
        id="firstNameField"
        placeholder="Enter first name"
        disabled={!isEditable}
        value={userData.firstName}
        onChange={(e) => onInputChange("firstName", e.target.value)}
      />
      <Input
        placeholder="Enter last name"
        disabled={!isEditable}
        value={userData.lastName}
        onChange={(e) => onInputChange("lastName", e.target.value)}
      />
    </div>
  </FormFieldWrapper>
);

export const PersonalInfoForm = ({
  userData,
  isEditable,
  onInputChange,
}: UserFormProps) => (
  <FormFieldWrapper
    LabelText="Personal Info"
    LabelFor="emailField"
    Important={isEditable}
    className="gap-3"
  >
    <Input
      id="emailField"
      placeholder="Enter @ email"
      type="email"
      disabled={!isEditable}
      value={userData.email}
      onChange={(e) => onInputChange("email", e.target.value)}
    />
    <div className="flex flex-wrap sm:flex-nowrap gap-2">
      <Input
        inputMode="numeric"
        placeholder="Enter phone number"
        disabled={!isEditable}
        value={userData.phone}
        onChange={(e) => onInputChange("phone", e.target.value)}
      />
      <DatePickerV2
        defaultDate={userData.dob}
        disabled={!isEditable}
        onDateChange={(date) => onInputChange("dob", date)}
        disableDates="future"
        placeholder="Select your DOB"
        closeOnDayClick
      />
    </div>
  </FormFieldWrapper>
);

export const RolesForm = ({
  userData,
  isEditable,
  onInputChange,
}: UserFormProps) => {
  const roles = useFilteredRoles();

  return (
    <FormFieldWrapper
      LabelText="Roles"
      LabelFor="roleField"
      Important={isEditable}
      className="gap-3"
    >
      <MultiSelect
        id="roleField"
        options={roles}
        defaultValue={userData.roles}
        disabled={!isEditable}
        onValueChange={(value) => onInputChange("roles", value)}
        placeholder="Select participants"
        variant="inverted"
        maxCount={3}
      />
    </FormFieldWrapper>
  );
};

export const AssignedProjectsForm = ({
  userData,
  isEditable,
  onInputChange,
}: UserFormProps) => {
  const { useProjectsStructure } = useInventory();
  const { data: projectsData, isLoading } = useProjectsStructure();
  const projectOptions =
    projectsData?.data?.map((project) => ({
      label: project.name,
      value: project.name,
    })) ?? [];

  return (
    <FormFieldWrapper LabelText="Client access projects" className="gap-3">
      <p className="text-sm text-muted-foreground">
        Select projects to limit users with “view all clients” permission.
        Leave empty to keep their current role-based visibility.
      </p>
      <MultiSelect
        options={projectOptions}
        defaultValue={userData.assignedProjects ?? []}
        disabled={!isEditable || isLoading}
        onValueChange={(projects) => onInputChange("assignedProjects", projects)}
        placeholder={
          isLoading ? "Loading projects..." : "Select projects from inventory"
        }
        variant="inverted"
      />
    </FormFieldWrapper>
  );
};

export const UsernameForm = ({ userData }: { userData: Partial<userType> }) => {
  return (
    <FormFieldWrapper
      LabelText="Username"
      LabelFor="usernameField"
      className="gap-3"
    >
      <Input
        id="usernameField"
        disabled
        type="username"
        value={userData.username}
        readOnly
      />
    </FormFieldWrapper>
  );
};
