import "./Page.css";

import { Link } from "react-router-dom";

import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

function NotFound() {

  return (

    <section className="page">

      <Container>

        <div className="page-header">

          <p className="section-tag">
            ERROR 404
          </p>

          <h1>

            This Story
            <br />
            Doesn't Exist

          </h1>

          <p className="page-text">

            It looks like you've wandered into
            an unwritten chapter.

          </p>

          <Link to="/">

            <Button>

              Return Home

            </Button>

          </Link>

        </div>

      </Container>

    </section>

  );

}

export default NotFound;