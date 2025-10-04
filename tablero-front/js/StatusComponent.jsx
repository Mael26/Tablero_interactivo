class StatusComponent extends React.Component {
    constructor( props ) {
        super( props );

        //Estado inicial
        this.state = { status: 'Cargando...', error: null };
    }
    
    componentDidMount() {
        fetch( this.fetchStatus() );
        this.timer = setInterval( () => this.fetchStatus(), 5000 );
    }

    fetchStatus() {
        fetch( 'http://localhost:4000/status' )
        .then( res => res.json() )
        .then(
            ( result ) => {
                this.setState({ status: result.status, error: null });
            },
            ( error ) => {
                this.setState({ status: 'Error al consultar el servidor', error: error });
            }
        );
    }

    render() {
            const { status, error } = this.state;
            if ( error ) {
                return <div><h1>Error</h1><p>{ error.message }</p></div>;
            }
            return (
                <div>
                    <h1>Estado del servidor</h1>
                    <p>{ status }</p>
                </div>
            );
        }
    }

ReactDOM.render( <StatusComponent />, document.getElementById('status') );
