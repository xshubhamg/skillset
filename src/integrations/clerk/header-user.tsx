import {
  Show,
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/tanstack-react-start";

export default function HeaderUser() {
  return (
    <>
      <Show when="signed-in">
        <UserButton />
      </Show>
      <Show when="signed-out">
        <SignInButton>
          <button className="btn-secondary" type="button">
            Sign in
          </button>
        </SignInButton>
        <SignUpButton>
          <button className="btn-primary" type="button">
            Sign up
          </button>
        </SignUpButton>
      </Show>
    </>
  );
}
